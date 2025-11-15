# Lost & Found Portal

A full-stack web application for listing and claiming lost/found items in your community.

## Features

### Core Features
- ✅ Add lost/found items with title, description, and contact information
- ✅ Display all items in a responsive grid layout
- ✅ Mark items as resolved
- ✅ Data validation on both frontend and backend

### Bonus Features
- ✅ Photo upload functionality (optional)
- ✅ Beautiful, modern UI with gradient design
- ✅ Responsive design for mobile and desktop

## Tech Stack

- **Frontend**: React 18
- **Backend**: Node.js + Express
- **Database**: MongoDB with Mongoose
- **File Upload**: Multer
- **Validation**: Express-validator

## Project Structure

```
Lost&Found/
├── backend/
│   ├── models/
│   │   └── Item.js          # MongoDB schema
│   ├── routes/
│   │   └── items.js         # API endpoints
│   ├── middleware/
│   │   └── validation.js    # Data validation
│   ├── uploads/             # Uploaded photos (created automatically)
│   ├── server.js            # Express server
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── ItemForm.js  # Add item form
│   │   │   └── ItemList.js  # Display items
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites

Before you begin, make sure you have the following installed:

1. **Node.js** (v14 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version` and `npm --version`

2. **MongoDB** (choose one option):
   - **Option A**: MongoDB Atlas (Cloud - Recommended for beginners)
     - Free account at: https://www.mongodb.com/cloud/atlas/register
     - No local installation needed
   - **Option B**: MongoDB Community Edition (Local)
     - macOS: `brew tap mongodb/brew && brew install mongodb-community`
     - Windows: Download from https://www.mongodb.com/try/download/community
     - Linux: Follow instructions at https://www.mongodb.com/docs/manual/installation/

3. **Git** (to clone the repository)
   - Usually pre-installed on macOS/Linux
   - Windows: Download from https://git-scm.com/

### Installation Steps

#### Step 1: Clone or Download the Project

If you received this as a zip file, extract it. If it's a git repository:
```bash
git clone <repository-url>
cd Lost&Found
```

#### Step 2: Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Install backend dependencies:**
   ```bash
   npm install
   ```
   This will install all required packages (Express, Mongoose, Multer, etc.)

3. **Create a `.env` file in the project root** (not in backend folder):
   ```bash
   # From the project root directory
   cd ..
   ```
   
   Create `.env` file with:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/lostfound
   NODE_ENV=development
   ```
   
   **For MongoDB Atlas users**, replace `MONGODB_URI` with your Atlas connection string:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/lostfound
   ```

4. **Set up MongoDB** (choose one):

   **Option A: MongoDB Atlas (Cloud - Recommended)**
   - Go to https://www.mongodb.com/cloud/atlas/register
   - Create a free account
   - Click "Build a Database" → Choose FREE tier (M0)
   - Create a cluster (choose a cloud provider and region)
   - Create a database user (username/password)
   - Under "Network Access", add your IP address (or 0.0.0.0/0 for development)
   - Click "Connect" → "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user password
   - Update `MONGODB_URI` in your `.env` file

   **Option B: MongoDB Local Installation**
   ```bash
   # macOS
   brew tap mongodb/brew
   brew install mongodb-community
   brew services start mongodb-community
   
   # Windows (using installer)
   # Download and run MongoDB Community Server installer
   # MongoDB will start automatically as a service
   
   # Linux (Ubuntu/Debian)
   # Follow: https://www.mongodb.com/docs/manual/installation/
   ```

5. **Start the backend server:**
   ```bash
   cd backend
   npm run dev
   ```
   
   You should see:
   - `MongoDB Connected: ...` (if MongoDB is connected)
   - `Server running on port 5000`
   
   If you see a MongoDB connection error, check your `.env` file and MongoDB setup.

#### Step 3: Frontend Setup

1. **Open a new terminal window** (keep backend running)

2. **Navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

3. **Install frontend dependencies:**
   ```bash
   npm install
   ```
   This will install React and all required packages.

4. **Start the frontend development server:**
   ```bash
   npm start
   ```
   
   The frontend will automatically open in your browser at `http://localhost:3000`

#### Step 4: Verify Everything Works

1. Backend should be running on `http://localhost:5000`
2. Frontend should be running on `http://localhost:3000`
3. Try creating a lost/found item in the browser
4. Check the backend terminal for any errors

## Quick Reference for New Users

**What to install:**
1. Node.js (https://nodejs.org/)
2. MongoDB Atlas (cloud, free) OR MongoDB Community Edition (local)

**Quick setup commands:**
```bash
# Backend
cd backend && npm install

# Frontend  
cd frontend && npm install

# Create .env in project root
echo "PORT=5000
MONGODB_URI=mongodb://localhost:27017/lostfound
NODE_ENV=development" > ../.env

# Run backend (Terminal 1)
cd backend && npm run dev

# Run frontend (Terminal 2)
cd frontend && npm start
```

**See INSTALLATION.md for detailed step-by-step instructions.**

## API Endpoints

### GET `/api/items`
Get all items
- Response: `{ success: true, data: [...] }`

### GET `/api/items/:id`
Get a single item by ID
- Response: `{ success: true, data: {...} }`

### POST `/api/items`
Create a new item
- Body: `{ title, description, contact, type, photo (file) }`
- Response: `{ success: true, message: "...", data: {...} }`

### PUT `/api/items/:id`
Update an item
- Body: `{ title, description, contact, type, resolved, photo (file) }`
- Response: `{ success: true, message: "...", data: {...} }`

### PATCH `/api/items/:id/resolve`
Mark an item as resolved
- Response: `{ success: true, message: "...", data: {...} }`

### DELETE `/api/items/:id`
Delete an item
- Response: `{ success: true, message: "..." }`

## Data Validation

The application includes comprehensive validation:

- **Title**: Required, 3-100 characters
- **Description**: Required, 10-500 characters
- **Contact**: Required, 5-100 characters
- **Type**: Required, must be "lost" or "found"
- **Photo**: Optional, max 5MB, image files only (jpeg, jpg, png, gif, webp)

## Usage

1. **Add an Item**: Click the "+ Add Lost/Found Item" button, fill in the form, optionally upload a photo, and submit.

2. **View Items**: All items are displayed in a grid. Items are sorted by creation date (newest first).

3. **Mark as Resolved**: Click the "Mark as Resolved" button on any unresolved item to mark it as resolved.

4. **Filter**: Resolved items are visually distinguished with reduced opacity and a "Resolved" badge.

## Team Roles Implementation

- **TL (Data Validation)**: Implemented in `backend/middleware/validation.js` using express-validator
- **Frontend (Add + List UI)**: Implemented in `frontend/src/components/ItemForm.js` and `ItemList.js`
- **Backend (CRUD endpoints)**: Implemented in `backend/routes/items.js`
- **Database (Items collection)**: Schema defined in `backend/models/Item.js`

## Development Notes

- The `uploads/` directory is created automatically when the first photo is uploaded
- Photos are served statically from `/uploads` endpoint
- All timestamps are automatically managed by MongoDB
- The frontend uses a proxy to communicate with the backend (configured in `package.json`)

## Troubleshooting

### 500 Internal Server Error when creating items

**Most common causes:**

1. **MongoDB not running or not installed:**
   
   **If using MongoDB Atlas (Cloud):**
   - Verify your connection string in `.env` is correct
   - Check your Atlas cluster is running (free tier may pause after inactivity)
   - Ensure your IP is whitelisted in Atlas Network Access settings
   
   **If using local MongoDB:**
   ```bash
   # Check if MongoDB is installed
   brew list | grep mongodb
   
   # If not installed, install it:
   brew tap mongodb/brew
   brew install mongodb-community
   
   # Check if MongoDB is running
   brew services list | grep mongodb
   
   # Start MongoDB if not running:
   brew services start mongodb-community
   ```
   
   **Quick Fix - Use MongoDB Atlas instead:**
   - Easier setup, no local installation needed
   - Free tier available
   - Just update MONGODB_URI in `.env` with your Atlas connection string

2. **Backend server not running:**
   - Make sure the backend is running on port 5000
   - Check backend terminal for error messages
   - Verify `.env` file exists in the backend directory

3. **Connection issues:**
   - Check if the frontend proxy is correctly configured (should be `http://localhost:5000`)
   - Verify both frontend (port 3000) and backend (port 5000) are running

4. **Check backend logs:**
   - Look at the backend terminal for detailed error messages
   - Common errors will be logged to the console

### Error: "Database connection error"

- Ensure MongoDB is installed and running
- Check your `MONGODB_URI` in the `.env` file
- For local MongoDB: `mongodb://localhost:27017/lostfound`
- For MongoDB Atlas: Use your connection string from Atlas dashboard

### Photo upload not working

- Check that the `uploads/` directory exists (created automatically)
- Verify file size is under 5MB
- Ensure file is an image (jpeg, jpg, png, gif, webp)

## Future Enhancements

- User authentication and authorization
- Search and filter functionality
- Category/tags for items
- Email notifications
- Location-based search
- Image optimization and resizing

