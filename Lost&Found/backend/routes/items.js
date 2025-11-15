const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const mongoose = require('mongoose');
const Item = require('../models/Item');
const { validateItem, handleValidationErrors } = require('../middleware/validation');

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '../uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'item-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif|webp/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb(new Error('Only image files are allowed (jpeg, jpg, png, gif, webp)'));
  }
};

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: fileFilter
});

// Error handler for multer - must be used as error middleware
const handleMulterError = (err, req, res, next) => {
  if (err) {
    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({
          success: false,
          message: 'File too large. Maximum size is 5MB'
        });
      }
      return res.status(400).json({
        success: false,
        message: err.message
      });
    }
    // Handle file filter errors
    return res.status(400).json({
      success: false,
      message: err.message || 'File upload error'
    });
  }
  next();
};

// GET all items
router.get('/', async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      data: items
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching items',
      error: error.message
    });
  }
});

// GET single item by ID
router.get('/:id', async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found'
      });
    }
    res.json({
      success: true,
      data: item
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching item',
      error: error.message
    });
  }
});

// POST create new item
router.post('/', (req, res, next) => {
  upload.single('photo')(req, res, (err) => {
    if (err) {
      return handleMulterError(err, req, res, next);
    }
    next();
  });
}, async (req, res) => {
  try {
    // Manual validation for multipart forms
    const { title, description, contact, type } = req.body;
    const errors = [];

    if (!title || title.trim().length < 3 || title.trim().length > 100) {
      errors.push({ field: 'title', message: 'Title is required and must be between 3 and 100 characters' });
    }
    if (!description || description.trim().length < 10 || description.trim().length > 500) {
      errors.push({ field: 'description', message: 'Description is required and must be between 10 and 500 characters' });
    }
    if (!contact || contact.trim().length < 5 || contact.trim().length > 100) {
      errors.push({ field: 'contact', message: 'Contact information is required and must be between 5 and 100 characters' });
    }
    if (!type || !['lost', 'found'].includes(type.toLowerCase())) {
      errors.push({ field: 'type', message: 'Type must be either "lost" or "found"' });
    }

    if (errors.length > 0) {
      // Delete uploaded file if validation fails
      if (req.file) {
        fs.unlinkSync(req.file.path);
      }
      return res.status(400).json({
        success: false,
        errors: errors
      });
    }
    
    const itemData = {
      title: title.trim(),
      description: description.trim(),
      contact: contact.trim(),
      type: type.toLowerCase()
    };

    // Add photo path if uploaded
    if (req.file) {
      itemData.photo = `/uploads/${req.file.filename}`;
    }

    // Check MongoDB connection
    const mongoState = mongoose.connection.readyState;
    console.log('MongoDB connection state:', mongoState, '(0=disconnected, 1=connected, 2=connecting, 3=disconnecting)');
    
    if (mongoState !== 1) {
      // Delete uploaded file if MongoDB is not connected
      if (req.file) {
        try {
          fs.unlinkSync(req.file.path);
        } catch (unlinkError) {
          console.error('Error deleting file:', unlinkError);
        }
      }
      return res.status(503).json({
        success: false,
        message: 'Database connection error. Please check if MongoDB is running.',
        error: 'MongoDB not connected. Connection state: ' + mongoState
      });
    }

    const item = new Item(itemData);
    await item.save();

    res.status(201).json({
      success: true,
      message: 'Item created successfully',
      data: item
    });
  } catch (error) {
    // Delete uploaded file if item creation fails
    if (req.file) {
      try {
        fs.unlinkSync(req.file.path);
      } catch (unlinkError) {
        console.error('Error deleting file:', unlinkError);
      }
    }
    
    // Log full error for debugging
    console.error('Error creating item:', error);
    console.error('Error stack:', error.stack);
    console.error('Error name:', error.name);
    console.error('MongoDB connection state:', mongoose.connection.readyState);
    
    // Check for MongoDB-specific errors
    let errorMessage = error.message;
    if (error.name === 'MongoServerError' || error.name === 'MongoNetworkError' || error.name === 'MongooseError') {
      errorMessage = 'Database error. Please check if MongoDB is running and accessible.';
    }
    
    res.status(500).json({
      success: false,
      message: 'Error creating item',
      error: errorMessage,
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// PUT update item (mark as resolved or update details)
router.put('/:id', (req, res, next) => {
  upload.single('photo')(req, res, (err) => {
    if (err) {
      return handleMulterError(err, req, res, next);
    }
    next();
  });
}, async (req, res) => {
  try {
    const { title, description, contact, type, resolved } = req.body;
    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found'
      });
    }

    // Update fields
    if (title) item.title = title;
    if (description) item.description = description;
    if (contact) item.contact = contact;
    if (type) item.type = type;
    if (resolved !== undefined) item.resolved = resolved === 'true' || resolved === true;

    // Handle photo update
    if (req.file) {
      // Delete old photo if exists
      if (item.photo) {
        const oldPhotoPath = path.join(__dirname, '..', item.photo);
        if (fs.existsSync(oldPhotoPath)) {
          fs.unlinkSync(oldPhotoPath);
        }
      }
      item.photo = `/uploads/${req.file.filename}`;
    }

    await item.save();

    res.json({
      success: true,
      message: 'Item updated successfully',
      data: item
    });
  } catch (error) {
    // Delete uploaded file if update fails
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).json({
      success: false,
      message: 'Error updating item',
      error: error.message
    });
  }
});

// PATCH mark item as resolved
router.patch('/:id/resolve', async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found'
      });
    }

    item.resolved = true;
    await item.save();

    res.json({
      success: true,
      message: 'Item marked as resolved',
      data: item
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating item',
      error: error.message
    });
  }
});

// DELETE item
router.delete('/:id', async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found'
      });
    }

    // Delete photo if exists
    if (item.photo) {
      const photoPath = path.join(__dirname, '..', item.photo);
      if (fs.existsSync(photoPath)) {
        fs.unlinkSync(photoPath);
      }
    }

    await Item.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Item deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting item',
      error: error.message
    });
  }
});

module.exports = router;

