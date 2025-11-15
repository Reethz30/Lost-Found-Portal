# Installation Guide for New Users

This guide will help you set up the Lost & Found Portal application on your computer.

## What You Need to Install

### 1. Node.js (Required)
- **What it is**: JavaScript runtime needed to run the application
- **Download**: https://nodejs.org/
- **Version**: v14 or higher (LTS version recommended)
- **How to verify**: Open terminal and run:
  ```bash
  node --version
  npm --version
  ```
  Both commands should show version numbers.

### 2. MongoDB (Required)
You have two options:

#### Option A: MongoDB Atlas (Cloud - Recommended)
- **What it is**: Free cloud database (no local installation)
- **Why recommended**: Easier setup, no configuration needed
- **Steps**:
  1. Go to https://www.mongodb.com/cloud/atlas/register
  2. Create a free account
  3. Create a free cluster (M0 tier)
  4. Create a database user
  5. Get your connection string
  6. Add it to `.env` file (see below)

#### Option B: MongoDB Community Edition (Local)
- **What it is**: Database running on your computer
- **Download**: 
  - macOS: Use Homebrew (see commands below)
  - Windows: https://www.mongodb.com/try/download/community
  - Linux: https://www.mongodb.com/docs/manual/installation/

## Step-by-Step Installation

### Step 1: Get the Project Files
- If you received a zip file, extract it
- If it's a git repository, clone it:
  ```bash
  git clone <repository-url>
  cd Lost&Found
  ```

### Step 2: Install Backend Dependencies
```bash
cd backend
npm install
```
This will install all required packages. Wait for it to complete (may take 1-2 minutes).

### Step 3: Install Frontend Dependencies
Open a new terminal window and run:
```bash
cd frontend
npm install
```
Wait for installation to complete.

### Step 4: Create Environment File
1. Go back to the project root directory
2. Create a file named `.env` (note the dot at the beginning)
3. Add the following content:

**For Local MongoDB:**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/lostfound
NODE_ENV=development
```

**For MongoDB Atlas:**
```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/lostfound
NODE_ENV=development
```
(Replace `username`, `password`, and `cluster` with your actual Atlas credentials)

### Step 5: Set Up MongoDB

#### If Using MongoDB Atlas:
- Your database is already set up in the cloud
- Just make sure your `.env` file has the correct connection string
- Make sure your IP is whitelisted in Atlas Network Access settings

#### If Using Local MongoDB:

**macOS:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Windows:**
- Download and run the MongoDB installer
- MongoDB will start automatically as a Windows service

**Linux:**
- Follow the official installation guide: https://www.mongodb.com/docs/manual/installation/

### Step 6: Start the Application

You need **two terminal windows** running simultaneously:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
You should see:
- `MongoDB Connected: ...` (or connection error if MongoDB isn't running)
- `Server running on port 5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```
Your browser should automatically open to `http://localhost:3000`

### Step 7: Verify It Works
1. You should see the Lost & Found Portal homepage
2. Click "+ Add Lost/Found Item"
3. Fill in the form and submit
4. The item should appear in the list

## Troubleshooting

### "MongoDB Connection Error"
- **Local MongoDB**: Make sure MongoDB is running (`brew services list` on macOS)
- **Atlas**: Check your connection string in `.env` file

### "Port 5000 already in use"
- Another application is using port 5000
- Change `PORT=5000` to `PORT=5001` in `.env` file
- Update frontend `package.json` proxy to match

### "Cannot find module"
- Run `npm install` again in the backend and frontend folders
- Delete `node_modules` folder and `package-lock.json`, then run `npm install`

### Frontend shows "Error creating item"
- Check that backend is running on port 5000
- Check backend terminal for error messages
- Verify MongoDB is connected (should see "MongoDB Connected" message)

## What Gets Installed

### Backend Dependencies:
- `express` - Web server framework
- `mongoose` - MongoDB object modeling
- `multer` - File upload handling
- `cors` - Cross-origin resource sharing
- `dotenv` - Environment variable management
- `express-validator` - Input validation

### Frontend Dependencies:
- `react` - UI library
- `react-dom` - React DOM rendering
- `react-scripts` - Build tools
- `axios` - HTTP client

## File Structure After Installation

```
Lost&Found/
├── backend/
│   ├── node_modules/        # Installed dependencies
│   ├── uploads/             # Created when first photo is uploaded
│   ├── package.json
│   └── ...
├── frontend/
│   ├── node_modules/        # Installed dependencies
│   ├── package.json
│   └── ...
├── .env                     # Your environment configuration
└── README.md
```

## Next Steps

Once everything is running:
1. Explore the application features
2. Try adding items with and without photos
3. Mark items as resolved
4. Check the backend terminal to see API requests

## Need Help?

- Check the main README.md for detailed documentation
- Review error messages in the backend terminal
- Verify all prerequisites are installed correctly

