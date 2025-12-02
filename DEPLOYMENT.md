# Neighborhood Service Finder - Deployment Guide

## Local Development Deployment

### Option 1: Using npm/yarn

#### Backend
```bash
cd backend
npm install
npm run dev  # For development with auto-reload
```

#### Frontend (in new terminal)
```bash
cd frontend
npm install
npm run dev
```

Access:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

### Option 2: Using Docker (Optional)

Create `docker-compose.yml` in project root:

```yaml
version: '3.8'

services:
  mongodb:
    image: mongo:5
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db

  backend:
    build: ./backend
    ports:
      - "5000:5000"
    depends_on:
      - mongodb
    environment:
      MONGODB_URI: mongodb://mongodb:27017/neighborhood-services
      JWT_SECRET: your-secret-key
      PORT: 5000
    volumes:
      - ./backend:/app
      - /app/node_modules

  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    depends_on:
      - backend
    environment:
      NEXT_PUBLIC_API_URL: http://backend:5000/api

volumes:
  mongo_data:
```

Run:
```bash
docker-compose up
```

## Production Deployment

### Vercel (Frontend)

1. Push code to GitHub
2. Go to https://vercel.com/new
3. Import your repository
4. Configure environment variables:
   - `NEXT_PUBLIC_API_URL`: Your backend API URL

### Heroku (Backend)

1. Install Heroku CLI
2. Login: `heroku login`
3. Create app: `heroku create your-app-name`
4. Set environment variables:
```bash
heroku config:set JWT_SECRET=your-secret-key
heroku config:set MONGODB_URI=your-mongodb-uri
```
5. Deploy: `git push heroku main`

### MongoDB Atlas (Database)

1. Sign up at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Set `MONGODB_URI` to connection string

### Environment Variables for Production

**Backend:**
```
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/neighborhood-services
JWT_SECRET=strong-random-secret-key-here
NODE_ENV=production
PORT=5000
```

**Frontend:**
```
NEXT_PUBLIC_API_URL=https://your-backend-api.com/api
```

## Database Setup

### MongoDB Local Setup

1. Install MongoDB Community Edition
2. Start MongoDB service
3. Create database and initial admin user:

```javascript
// mongosh
use neighborhood-services
db.createCollection("admins")

// Insert initial admin user (password should be hashed)
db.admins.insertOne({
  email: "admin@example.com",
  password: "$2a$10$...",  // bcryptjs hashed password
  name: "Admin User",
  role: "superadmin",
  isActive: true,
  createdAt: new Date(),
  updatedAt: new Date()
})
```

### MongoDB Atlas Setup

1. Create account at MongoDB Atlas
2. Create cluster (free tier available)
3. Create database user
4. Whitelist IP address
5. Get connection string
6. Use connection string as `MONGODB_URI`

## Quick Start Checklist

- [ ] Clone repository
- [ ] Install Node.js 16+
- [ ] Install MongoDB or set up MongoDB Atlas
- [ ] Backend: Copy `.env.example` to `.env` and configure
- [ ] Backend: `npm install && npm run dev`
- [ ] Frontend: `npm install && npm run dev`
- [ ] Access http://localhost:3000
- [ ] Test location search
- [ ] Test WhatsApp integration
- [ ] Admin login and approve a test service

## Troubleshooting

### Backend won't start
- Check MongoDB connection: `MONGODB_URI` is correct
- Port 5000 in use: Change `PORT` in `.env`
- Dependencies missing: `rm -rf node_modules && npm install`

### Frontend won't start
- Clear Next.js cache: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`
- Check backend is running on correct port

### Geolocation not working
- Browser location permission granted?
- Using HTTPS or localhost (required for geolocation API)
- Coordinates in correct format (decimal degrees)

### WhatsApp not opening
- Check phone number format (include country code)
- Verify WhatsApp Business number is correct
- URL encoding of message working properly

## Performance Optimization

### Backend
- Add caching for service listings
- Implement pagination limits
- Use database indexing on frequently queried fields
- Add rate limiting for API endpoints

### Frontend
- Image optimization with Next.js Image component
- Code splitting and lazy loading
- CSS minification (automatic with Tailwind)
- Implement service worker for offline support

## Security Checklist

- [ ] Change JWT_SECRET in production
- [ ] Use HTTPS in production
- [ ] Set secure CORS origins
- [ ] Enable MongoDB authentication
- [ ] Validate all user inputs
- [ ] Use environment variables for secrets
- [ ] Implement CSRF protection
- [ ] Add request rate limiting
- [ ] Regular security audits

## Monitoring & Logging

### Recommended Tools
- **Application Monitoring**: New Relic, Datadog
- **Error Tracking**: Sentry, LogRocket
- **Logging**: Winston, Morgan
- **Performance**: Lighthouse CI

## Backup & Recovery

### MongoDB Backup
```bash
# Local backup
mongodump --uri "mongodb://localhost:27017/neighborhood-services" --out ./backup

# Local restore
mongorestore --uri "mongodb://localhost:27017/neighborhood-services" ./backup
```

## Scaling Considerations

1. **Load Balancing**: Use Nginx for multiple backend instances
2. **Caching**: Redis for session and data caching
3. **CDN**: CloudFlare for frontend asset distribution
4. **Database Replication**: MongoDB replica sets
5. **Microservices**: Separate services for payments, notifications, etc.

## Support

For deployment issues, refer to:
- Backend logs: `npm run dev` console output
- Frontend logs: Browser console and Next.js terminal
- Database logs: MongoDB logs directory

---

**Deployment successful! 🚀**
