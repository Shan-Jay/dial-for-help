# 📂 Project Directory Structure

```
Call For Help (Root Directory)
│
├── 📖 Documentation Files
│   ├── README.md                    # Main project overview
│   ├── QUICK_START.md              # Step-by-step setup guide
│   ├── API_DOCUMENTATION.md        # API endpoint reference
│   ├── DEPLOYMENT.md               # Production deployment guide
│   ├── FEATURES_CHECKLIST.md       # Feature status and roadmap
│   ├── SETUP_COMPLETE.md           # Project completion summary
│   └── PROJECT_STRUCTURE.md        # This file
│
├── 📦 BACKEND (Node.js/Express)
│   │
│   ├── 📁 models/
│   │   ├── ServiceProvider.js       # Service provider schema
│   │   ├── Review.js               # Review/rating schema
│   │   └── Admin.js                # Admin user schema
│   │
│   ├── 📁 controllers/
│   │   ├── serviceController.js    # Service business logic
│   │   ├── reviewController.js     # Review management logic
│   │   └── adminController.js      # Admin operations logic
│   │
│   ├── 📁 routes/
│   │   ├── services.js             # Service endpoints
│   │   ├── reviews.js              # Review endpoints
│   │   └── admin.js                # Admin endpoints
│   │
│   ├── 📁 middleware/
│   │   └── auth.js                 # JWT & CORS middleware
│   │
│   ├── 📁 config/
│   │   └── database.js             # MongoDB connection config
│   │
│   ├── 🚀 server.js                # Main Express app
│   ├── 📦 package.json             # Dependencies & scripts
│   ├── .env.example                # Environment template
│   └── .gitignore                  # Git ignore rules
│
├── 🎨 FRONTEND (Next.js/React)
│   │
│   ├── 📁 app/
│   │   │
│   │   ├── page.js                 # Home - service search
│   │   ├── layout.js               # Root layout component
│   │   ├── globals.css             # Global styles
│   │   │
│   │   ├── 📁 services/
│   │   │   ├── create/
│   │   │   │   └── page.js         # Create service form
│   │   │   └── [id]/
│   │   │       └── page.js         # Service details page
│   │   │
│   │   └── 📁 admin/
│   │       ├── login/
│   │       │   └── page.js         # Admin login page
│   │       ├── dashboard/
│   │       │   └── page.js         # Admin dashboard
│   │       ├── approvals/
│   │       │   └── page.js         # Service approvals
│   │       ├── reviews/
│   │       │   └── page.js         # Review moderation
│   │       └── services/
│   │           └── page.js         # Service management
│   │
│   ├── 📁 components/
│   │   ├── LocationInput.js        # Location search input
│   │   ├── FilterBar.js            # Service filter component
│   │   └── ServiceCard.js          # Service listing card
│   │
│   ├── 📁 lib/
│   │   ├── api.js                  # Axios API client
│   │   └── store.js                # Zustand state store
│   │
│   ├── 📁 public/                  # Static assets (images, etc)
│   │
│   ├── ⚙️ Configuration Files
│   │   ├── next.config.js          # Next.js config
│   │   ├── tailwind.config.js      # Tailwind CSS config
│   │   ├── postcss.config.js       # PostCSS config
│   │   ├── tsconfig.json           # TypeScript config
│   │   ├── 📦 package.json         # Dependencies & scripts
│   │   └── .gitignore              # Git ignore rules
│   │
│   ├── 🔑 Environment Files (to create)
│   │   └── .env.local              # Local environment variables
│   │   └── .env.local.example      # Example environment variables
│   │
│   └── 📖 documentation
│       └── (README included in frontend if needed)
│
└── 🛠️ Root Level Files
    ├── README.md                   # Main documentation (root level)
    ├── QUICK_START.md             # Setup guide
    ├── DEPLOYMENT.md              # Deployment instructions
    ├── API_DOCUMENTATION.md       # API reference
    ├── FEATURES_CHECKLIST.md      # Features and roadmap
    ├── SETUP_COMPLETE.md          # Project summary
    └── .github/                   # GitHub configurations (optional)
        └── copilot-instructions.md
```

---

## 📊 File Count Summary

### Backend
- **Models**: 3 files
- **Controllers**: 3 files
- **Routes**: 3 files
- **Middleware**: 1 file
- **Config**: 1 file
- **Main**: 1 file (server.js)
- **Config**: 3 files (package.json, .env.example, .gitignore)
- **Total Backend**: ~15 files

### Frontend
- **Pages**: 9 files (home, service detail, create, admin pages)
- **Components**: 3 files
- **Libraries**: 2 files
- **Config**: 5 files (next.config, tailwind, postcss, tsconfig, package.json)
- **Styles**: 1 file (globals.css)
- **Environment**: 1 file (.env.local)
- **Total Frontend**: ~21 files

### Documentation
- **Main README**: 1
- **Quick Start**: 1
- **API Docs**: 1
- **Deployment**: 1
- **Features**: 1
- **Setup Complete**: 1
- **Project Structure**: 1 (this file)
- **Total Docs**: 7 files

### Grand Total: 45+ files

---

## 🔌 Key Technologies & Locations

| Technology | Files | Purpose |
|---|---|---|
| **Express.js** | `backend/server.js` | REST API framework |
| **MongoDB** | `backend/config/database.js` | Database |
| **Mongoose** | `backend/models/*.js` | ODM |
| **JWT** | `backend/middleware/auth.js` | Authentication |
| **Next.js** | `frontend/app/layout.js` | React framework |
| **Tailwind CSS** | `frontend/app/globals.css` | Styling |
| **Zustand** | `frontend/lib/store.js` | State management |
| **Axios** | `frontend/lib/api.js` | HTTP client |
| **React** | `frontend/components/*.js` | UI components |

---

## 🔄 Data Flow Architecture

```
User (Frontend)
    ↓
Next.js Client ← React Components
    ↓
API Requests (Axios)
    ↓
Express.js Backend
    ↓
Middleware (Auth, Validation)
    ↓
Controllers (Business Logic)
    ↓
MongoDB Database
```

---

## 📡 API Routing Structure

```
/api
├── /services
│   ├── GET     (all services)
│   ├── GET /:id (service details)
│   ├── GET /nearby (location search)
│   ├── GET /types (service types)
│   ├── POST    (create service)
│   ├── PUT /:id (update service)
│   └── DELETE /:id (delete service)
│
├── /reviews
│   ├── GET /:serviceProviderId (get reviews)
│   └── POST (add review)
│
└── /admin
    ├── POST /login (admin login)
    ├── GET /dashboard/stats (statistics)
    ├── GET /approvals/pending (pending services)
    ├── PUT /approvals/:id (approve service)
    ├── DELETE /approvals/:id (reject service)
    ├── GET /reviews/pending (pending reviews)
    └── PUT /reviews/:id (approve review)
```

---

## 🗂️ Component Hierarchy

```
App (layout.js)
│
├── Header/Navigation
│
├── Home Page (page.js)
│   ├── LocationInput
│   ├── FilterBar
│   └── ServiceGrid
│       └── ServiceCard (repeating)
│
├── Service Detail Page ([id]/page.js)
│   ├── Service Info
│   ├── Contact Buttons
│   └── Reviews Section
│       └── ReviewForm
│       └── ReviewList
│
├── Create Service Page (create/page.js)
│   └── ServiceForm
│
└── Admin Pages
    ├── Admin Layout
    ├── Dashboard (dashboard/page.js)
    ├── Approvals (approvals/page.js)
    ├── Reviews (reviews/page.js)
    └── Services (services/page.js)
```

---

## 🔐 Security Architecture

```
Request
  ↓
CORS Middleware ← Check Origin
  ↓
Express Validator ← Validate Input
  ↓
JWT Auth Middleware (if protected) ← Verify Token
  ↓
Controller Logic
  ↓
Database Operation
  ↓
Response
```

---

## 📦 Dependencies Locations

### Backend (backend/package.json)
- express, mongoose, dotenv, cors
- express-validator, bcryptjs, jsonwebtoken
- geolocation, geolib

### Frontend (frontend/package.json)
- react, react-dom, next
- axios, react-icons, react-map-gl
- zustand, tailwindcss

---

## 🎯 Entry Points

### Backend Entry
```
backend/server.js
└── Listens on PORT 5000
    └── Connects to MongoDB
        └── Loads routes and middleware
```

### Frontend Entry
```
frontend/app/layout.js
└── Root layout
    └── app/page.js (Home)
        └── Components render
```

---

## 🔄 File Relationships

```
ServiceProvider Model (models/ServiceProvider.js)
    ↓ used by
serviceController.js (controllers)
    ↓ used by
services.js (routes)
    ↓ mounted in
server.js (main app)

Frontend: page.js
    ↓ imports
components/ServiceCard.js
    ↓ calls
lib/api.js
    ↓ requests to
Backend API
```

---

## 📋 Configuration Files

| File | Purpose |
|------|---------|
| `backend/.env` | Backend environment variables |
| `frontend/.env.local` | Frontend environment variables |
| `backend/server.js` | Express configuration |
| `frontend/next.config.js` | Next.js configuration |
| `frontend/tailwind.config.js` | Tailwind CSS configuration |
| `frontend/tsconfig.json` | TypeScript configuration |
| `backend/package.json` | Backend dependencies |
| `frontend/package.json` | Frontend dependencies |

---

## 🚀 Deployment Structure

```
Production Server
│
├── Backend Service
│   ├── Node.js Runtime
│   ├── Express Server
│   └── Environment Variables
│
├── Frontend Service
│   ├── Next.js Build
│   ├── Static Assets
│   └── Environment Variables
│
└── Database
    └── MongoDB Instance
        └── Credentials & URI
```

---

## 📊 Database Collections

```
neighborhood-services (Database)
│
├── serviceproviders (Collection)
│   └── Indexed on: location (2dsphere)
│
├── reviews (Collection)
│
└── admins (Collection)
```

---

## 🔗 Important File Connections

### For Users:
1. `frontend/app/page.js` → `components/LocationInput.js` → `lib/api.js` → `backend/routes/services.js`

### For Service Providers:
1. `frontend/app/services/create/page.js` → `lib/api.js` → `backend/routes/services.js` → `models/ServiceProvider.js`

### For Admins:
1. `frontend/app/admin/login/page.js` → `lib/api.js` → `backend/routes/admin.js` → `models/Admin.js`
2. `frontend/app/admin/approvals/page.js` → `lib/api.js` → `backend/controllers/adminController.js`

---

## 💾 Backup & Version Control

### What to Backup
```
.env (contains secrets)
MongoDB data (automatic with Atlas)
User data (reviews, listings)
Admin accounts
```

### Git Ignore
```
backend/: node_modules/, .env, *.log
frontend/: node_modules/, .next, .env.local
```

---

## 🎓 Learning Resources by File Type

### Backend Learning
- `server.js` - Express fundamentals
- `models/*.js` - MongoDB schemas
- `middleware/auth.js` - JWT authentication
- `config/database.js` - Database connection

### Frontend Learning
- `app/page.js` - Next.js pages
- `components/*.js` - React components
- `lib/store.js` - State management
- `app/globals.css` - Tailwind CSS

---

## 📈 Scalability Notes

### Easy to Scale Components
- ✅ Add more routes (frontend/app/*)
- ✅ Add more API endpoints (backend/routes/*)
- ✅ Add more models (backend/models/*)
- ✅ Add more components (frontend/components/*)

### Hard to Scale Components
- ⚠️ Database queries (may need optimization)
- ⚠️ File structure (may need refactoring)
- ⚠️ API rate limits (not implemented)

---

## 🔍 File Search Tips

| Need | File Location |
|------|---|
| Change service types | `backend/models/ServiceProvider.js` |
| Add new API endpoint | `backend/routes/` + `backend/controllers/` |
| Modify UI styling | `frontend/app/globals.css` or `tailwind.config.js` |
| Change database connection | `backend/config/database.js` |
| Modify state management | `frontend/lib/store.js` |
| Add admin functionality | `frontend/app/admin/` + `backend/controllers/adminController.js` |

---

## 📱 Responsive Design Structure

All frontend pages use Tailwind CSS responsive utilities:
```
grid-cols-1           (mobile)
md:grid-cols-2        (tablet)
lg:grid-cols-3        (desktop)
```

Files using this pattern: All `.js` files in `frontend/app/`

---

## ✅ Quick File Verification Checklist

Backend Files Present:
- [ ] `backend/server.js`
- [ ] `backend/package.json`
- [ ] `backend/models/ServiceProvider.js`
- [ ] `backend/models/Review.js`
- [ ] `backend/models/Admin.js`
- [ ] `backend/controllers/` (3 files)
- [ ] `backend/routes/` (3 files)
- [ ] `backend/middleware/auth.js`
- [ ] `backend/config/database.js`

Frontend Files Present:
- [ ] `frontend/app/page.js`
- [ ] `frontend/app/layout.js`
- [ ] `frontend/app/services/create/page.js`
- [ ] `frontend/app/services/[id]/page.js`
- [ ] `frontend/app/admin/login/page.js`
- [ ] `frontend/app/admin/dashboard/page.js`
- [ ] `frontend/components/` (3 files)
- [ ] `frontend/lib/api.js`
- [ ] `frontend/lib/store.js`

Configuration:
- [ ] `backend/.env.example`
- [ ] `frontend/.env.local.example`
- [ ] `frontend/next.config.js`
- [ ] `frontend/tailwind.config.js`

Documentation:
- [ ] All `.md` files in root

---

**Last Updated**: December 2, 2024
**Status**: Complete ✅
**Ready for**: Development, Testing, Deployment
