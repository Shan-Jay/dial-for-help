# 🚀 Quick Start Guide

## Neighborhood Service Finder App - Setup Instructions

This guide will help you set up the complete application locally.

### ⏱️ Estimated Setup Time: 15-20 minutes

---

## 📋 Prerequisites

Before starting, ensure you have:

1. **Node.js** (v16 or higher)
   - Download: https://nodejs.org/
   - Verify: `node --version`

2. **npm** or **yarn** (comes with Node.js)
   - Verify: `npm --version`

3. **MongoDB** (Local or Cloud)
   - **Local**: https://www.mongodb.com/try/download/community
   - **Cloud**: https://www.mongodb.com/cloud/atlas (Free tier available)

4. **Git** (Optional, for version control)
   - Download: https://git-scm.com/

5. **Code Editor** (VS Code recommended)
   - Download: https://code.visualstudio.com/

---

## 🔧 Installation Steps

### Step 1: Navigate to Project Directory

```bash
cd "f:\Call For Help"
```

### Step 2: Set Up Backend

#### 2.1 Navigate to backend folder
```bash
cd backend
```

#### 2.2 Install dependencies
```bash
npm install
```

#### 2.3 Create environment file
Create a file named `.env` in the backend folder:

**Windows (Command Prompt):**
```cmd
copy .env.example .env
```

**Mac/Linux:**
```bash
cp .env.example .env
```

#### 2.4 Configure MongoDB

**Option A: Local MongoDB**
```env
MONGODB_URI=mongodb://localhost:27017/neighborhood-services
```

**Option B: MongoDB Atlas (Cloud)**
1. Sign up at https://www.mongodb.com/cloud/atlas
2. Create a cluster (free tier: M0)
3. Create a database user
4. Whitelist your IP address
5. Get connection string
6. Update `.env`:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/neighborhood-services
```

#### 2.5 Update other environment variables

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/neighborhood-services
JWT_SECRET=your-super-secret-key-change-this
NODE_ENV=development
WHATSAPP_BUSINESS_API_KEY=your-api-key
ADMIN_EMAIL=admin@neighborhoodservices.com
```

#### 2.6 Start backend server
```bash
npm run dev
```

**Expected output:**
```
Server running on http://localhost:5000
MongoDB Connected: localhost
```

✅ **Backend is running!** Leave this terminal open.

---

### Step 3: Set Up Frontend

#### 3.1 Open a NEW terminal and navigate to frontend

```bash
cd "f:\Call For Help\frontend"
```

#### 3.2 Install dependencies
```bash
npm install
```

This might take 2-3 minutes on first install.

#### 3.3 Create environment file

Create `.env.local` file in the frontend folder:

**Windows (Command Prompt):**
```cmd
echo NEXT_PUBLIC_API_URL=http://localhost:5000/api > .env.local
```

**Mac/Linux:**
```bash
echo "NEXT_PUBLIC_API_URL=http://localhost:5000/api" > .env.local
```

Or manually create the file with content:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

#### 3.4 Start frontend server
```bash
npm run dev
```

**Expected output:**
```
- Local: http://localhost:3000
- Environments: .env.local
```

✅ **Frontend is running!**

---

## 🌐 Access the Application

### Open Your Browser

1. **User Application**: http://localhost:3000
2. **Backend API**: http://localhost:5000
3. **Admin Panel**: http://localhost:3000/admin/login

---

## 🧪 Testing the Application

### Test 1: User Search

1. Go to http://localhost:3000
2. Click "Use My Location" button
3. Grant browser permission to access location
4. See services near you (initially empty - need to create listings)

### Test 2: Create a Service Listing

1. Click "Post Service" button on home page
2. Fill in all fields:
   - Name: "Test Provider"
   - Email: "test@example.com"
   - Phone: "9876543210"
   - WhatsApp: "919876543210"
   - Service Type: "Electrician"
   - Description: "Test service"
   - Get Location: Use your coordinates
   - City: "Your City"
3. Click "Post Service"
4. You should see: "Service listing created. Awaiting admin approval."

### Test 3: Admin Approval

1. Go to http://localhost:3000/admin/login
2. Login credentials (add to database first - see below)
3. Approve the pending service
4. Go back to home and search - you should see the service

### Test 4: Rating & Review

1. Click "Details" on any service card
2. Scroll to reviews section
3. Submit a review with rating
4. Admin can approve/reject reviews

---

## 🔑 Setting Up Admin User

### Method 1: Using MongoDB Compass (GUI)

1. Download MongoDB Compass: https://www.mongodb.com/products/tools/compass
2. Connect to your MongoDB instance
3. Navigate to: `neighborhood-services` > `admins`
4. Insert new document:

```json
{
  "email": "admin@example.com",
  "password": "$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86xVXAaxe8O",
  "name": "Admin User",
  "role": "superadmin",
  "isActive": true,
  "createdAt": new Date(),
  "updatedAt": new Date()
}
```

**Note:** The password hash above is for "password". Change it for production!

### Method 2: Temporary Script

Create `seed.js` in backend folder:

```javascript
import mongoose from 'mongoose';
import bcryptjs from 'bcryptjs';
import Admin from './models/Admin.js';
import dotenv from 'dotenv';

dotenv.config();

async function seedAdmin() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    
    const existingAdmin = await Admin.findOne({ email: 'admin@example.com' });
    if (existingAdmin) {
      console.log('Admin already exists');
      process.exit(0);
    }

    const salt = await bcryptjs.genSalt(10);
    const hashedPassword = await bcryptjs.hash('password123', salt);

    const admin = new Admin({
      email: 'admin@example.com',
      password: hashedPassword,
      name: 'Admin User',
      role: 'superadmin',
      isActive: true,
    });

    await admin.save();
    console.log('Admin user created successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

seedAdmin();
```

Run:
```bash
node seed.js
```

---

## 🛠️ Troubleshooting

### Issue: Port 5000 already in use

**Solution:**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>
```

Or change PORT in `.env`:
```env
PORT=5001
```

### Issue: Port 3000 already in use

**Solution:**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :3000
kill -9 <PID>
```

Or run on different port:
```bash
npm run dev -- -p 3001
```

### Issue: MongoDB connection error

1. Check MongoDB is running:
   ```bash
   # Windows
   net start MongoDB
   
   # Mac
   brew services start mongodb-community
   ```

2. Verify connection string in `.env`

3. If using MongoDB Atlas:
   - Check IP whitelist
   - Verify username/password
   - Ensure database exists

### Issue: Frontend can't connect to backend

1. Check backend is running on 5000
2. Verify `.env.local` has correct API URL
3. Check CORS settings in backend
4. Browser console for errors (F12)

### Issue: geolocation not working

1. Grant browser permission
2. Only works on localhost or HTTPS
3. Check browser console for errors
4. Try Firefox if Chrome has issues

### Issue: WhatsApp button not working

1. Check phone number format (include country code)
2. Example: `919876543210` (not `+91-9876-543210`)
3. WhatsApp must be installed on device
4. Try on mobile device

---

## 📱 Testing on Mobile Device

### Same Network Setup

1. Get your computer's IP address:
   ```bash
   # Windows
   ipconfig
   
   # Mac/Linux
   ifconfig
   ```
   
   Look for IPv4 address (e.g., `192.168.1.100`)

2. Update backend CORS in `server.js`:
   ```javascript
   app.use(cors({
     origin: ['http://localhost:3000', 'http://192.168.1.100:3000']
   }));
   ```

3. On mobile, visit: `http://192.168.1.100:3000`

---

## 📚 Project File Structure

```
Call For Help/
├── backend/
│   ├── models/              # Database models
│   ├── controllers/         # Business logic
│   ├── routes/             # API endpoints
│   ├── middleware/         # Authentication
│   ├── config/             # Configuration
│   ├── server.js           # Main server
│   ├── package.json        # Dependencies
│   └── .env                # Environment variables
│
└── frontend/
    ├── app/                # Next.js pages
    ├── components/         # React components
    ├── lib/               # Utilities
    ├── public/            # Static files
    ├── package.json       # Dependencies
    └── .env.local         # Environment variables
```

---

## 📖 Next Steps

1. **Explore Features**: Test all functionality
2. **Read API Documentation**: See `API_DOCUMENTATION.md`
3. **Review Code**: Understand the structure
4. **Deployment**: See `DEPLOYMENT.md` for production setup
5. **Customization**: Modify for your needs

---

## 🆘 Need Help?

### Check These Files First
- `README.md` - Project overview
- `API_DOCUMENTATION.md` - API endpoints
- `DEPLOYMENT.md` - Production guide

### Common Issues Resolved In Terminal

**Backend issues:**
```bash
cd backend
rm -rf node_modules
npm install
npm run dev
```

**Frontend issues:**
```bash
cd frontend
rm -rf node_modules .next
npm install
npm run dev
```

---

## 🎉 Success Checklist

- [ ] Backend running on http://localhost:5000
- [ ] Frontend running on http://localhost:3000
- [ ] Database connected (MongoDB)
- [ ] Can view home page
- [ ] Can create service listing
- [ ] Can approve in admin panel
- [ ] Can search for services
- [ ] Can submit reviews
- [ ] WhatsApp button opens correctly

---

## 💡 Tips

1. **Keep terminals open** - Don't close either backend or frontend terminal
2. **Check console** - Look at terminal output for errors
3. **Refresh browser** - Use Ctrl+R to refresh if changes don't appear
4. **Clear cache** - Ctrl+Shift+Delete for browser cache
5. **Check network** - Open DevTools (F12) > Network tab to see API calls

---

## 🚀 You're All Set!

The application is now ready for development and testing. Start exploring the features and have fun! 🎊

---

**Last Updated:** December 2, 2024
