# Neighborhood Service Finder App

A comprehensive platform to find nearby local services such as electricians, plumbers, tutors, and tailors in small towns and villages.

## 🎯 Features

### For Users
- **Location-based Search**: Find services near your location using GPS
- **Service Filtering**: Filter by service type (Electrician, Plumber, Tailor, Tutor)
- **Radius Search**: Adjustable search radius (1-50 km)
- **WhatsApp Integration**: Direct WhatsApp contact button
- **Phone Call Button**: Quick call functionality
- **Rating System**: View and submit reviews/ratings
- **Service Details**: View comprehensive service provider information
- **Responsive Design**: Works on desktop, tablet, and mobile

### For Service Providers
- **Easy Registration**: Simple form to list your services
- **Admin Approval**: Safety feature to prevent fake listings
- **Profile Management**: Update your information and certifications
- **Rating Display**: Build credibility through customer reviews
- **Experience Showcase**: Display years of experience and certifications

### For Admins
- **Dashboard**: View statistics and overview
- **Service Approvals**: Review and approve/reject service listings
- **Review Management**: Moderate customer reviews
- **Analytics**: See breakdown of services by type
- **User Management**: Manage all service providers

## 🏗️ Project Structure

```
Call For Help/
├── backend/                 # Node.js/Express API
│   ├── models/             # MongoDB schemas
│   ├── controllers/        # Business logic
│   ├── routes/            # API endpoints
│   ├── middleware/        # Authentication & validation
│   ├── config/            # Database configuration
│   ├── server.js          # Main server file
│   ├── package.json       # Dependencies
│   └── .env.example       # Environment variables template
│
└── frontend/              # Next.js/React Application
    ├── app/              # Next.js App Router
    │   ├── page.js       # Home page
    │   ├── layout.js     # Root layout
    │   ├── services/     # Service pages
    │   ├── admin/        # Admin dashboard
    │   └── globals.css   # Global styles
    ├── components/       # Reusable components
    ├── lib/             # Utilities and API client
    ├── public/          # Static assets
    ├── package.json     # Dependencies
    └── next.config.js   # Next.js configuration
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm/yarn
- MongoDB (local or Atlas cloud)
- Git

### Backend Setup

1. **Clone and navigate to backend:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create `.env` file:**
```bash
cp .env.example .env
```

4. **Configure environment variables:**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/neighborhood-services
JWT_SECRET=your-secret-key-change-in-production
NODE_ENV=development
WHATSAPP_BUSINESS_API_KEY=your-whatsapp-business-api-key
ADMIN_EMAIL=admin@neighborhoodservices.com
```

5. **Start the server:**
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

Server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend:**
```bash
cd frontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create `.env.local` file:**
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

4. **Start development server:**
```bash
npm run dev
```

Application will run on `http://localhost:3000`

### Build for Production

**Backend:**
```bash
cd backend
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
npm start
```

## 📡 API Endpoints

### Services
- `GET /api/services` - Get all services (paginated)
- `GET /api/services/nearby` - Get nearby services
- `GET /api/services/:id` - Get service details
- `GET /api/services/types` - Get service types
- `POST /api/services` - Create service listing
- `PUT /api/services/:id` - Update service
- `DELETE /api/services/:id` - Delete service

### Reviews
- `GET /api/reviews/:serviceProviderId` - Get reviews
- `POST /api/reviews` - Add review

### Admin
- `POST /api/admin/login` - Admin login
- `GET /api/admin/dashboard/stats` - Dashboard statistics
- `GET /api/admin/approvals/pending` - Get pending approvals
- `PUT /api/admin/approvals/:serviceId` - Approve service
- `DELETE /api/admin/approvals/:serviceId` - Reject service
- `GET /api/admin/reviews/pending` - Get pending reviews
- `PUT /api/admin/reviews/:reviewId` - Approve review

## 🗄️ Database Schema

### ServiceProvider
- name, email, phone, whatsappNumber
- serviceType, description
- location (GeoJSON for proximity search)
- address (street, city, state, zipCode)
- rating, reviewCount
- isApproved, isActive
- yearsOfExperience, certifications
- Geospatial index for location-based queries

### Review
- serviceProviderId (reference)
- userId, rating (1-5), comment
- isApproved, timestamps

### Admin
- email, password (hashed)
- name, role (superadmin/moderator)
- isActive

## 🔐 Authentication

- **Admin Login**: JWT token-based authentication
- **Token Storage**: localStorage for frontend persistence
- **Protected Routes**: Middleware checks for valid tokens
- **Token Expiry**: 7 days

## 🎨 UI/UX Features

- **Modern Design**: Clean, user-friendly interface
- **Tailwind CSS**: Responsive and customizable styling
- **Loading States**: Smooth loading animations
- **Error Handling**: User-friendly error messages
- **Cards Layout**: Service providers displayed in card grid
- **Interactive Elements**: Hover effects and transitions

## 📱 WhatsApp Integration

Click the WhatsApp button to send a predefined message to the service provider:
- Opens WhatsApp with pre-filled message
- Shows service provider's name
- Includes app reference

Example: `https://wa.me/{phoneNumber}?text={message}`

## 🔍 Location-Based Search

- Uses geolocation API for user's current position
- MongoDB geospatial queries for efficient proximity search
- Adjustable search radius (1-50 km)
- Displays services within specified range

## 👨‍💼 Admin Dashboard Features

1. **Overview Statistics**
   - Total approved services
   - Pending approvals count
   - Total reviews
   - Pending reviews count
   - Services breakdown by type

2. **Service Management**
   - View pending service listings
   - Review provider details and certifications
   - Approve or reject listings

3. **Review Moderation**
   - View all pending reviews
   - Approve or reject customer reviews
   - Prevent spam/inappropriate content

## 🛠️ Technologies Used

### Backend
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: express-validator
- **Security**: bcryptjs for password hashing
- **Geospatial**: MongoDB 2dsphere index

### Frontend
- **Framework**: Next.js 14
- **UI Library**: React 18
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **HTTP Client**: Axios
- **Icons**: react-icons
- **Maps**: react-map-gl (optional enhancement)

## 📝 Environment Variables

**Backend (.env):**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/neighborhood-services
JWT_SECRET=your-secret-key-change-in-production
NODE_ENV=development
WHATSAPP_BUSINESS_API_KEY=your-whatsapp-business-api-key
ADMIN_EMAIL=admin@neighborhoodservices.com
```

**Frontend (.env.local):**
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## 🔒 Security Considerations

1. **Password Hashing**: Passwords are hashed using bcryptjs
2. **JWT Tokens**: Secure token-based authentication
3. **CORS**: Configured to prevent unauthorized access
4. **Input Validation**: All inputs are validated server-side
5. **Admin Approval**: Prevents fake service listings
6. **Review Moderation**: Prevents spam and inappropriate content

## 📈 Future Enhancements

- [ ] Stripe/Razorpay payment integration
- [ ] Email verification for new providers
- [ ] SMS notifications
- [ ] Advanced filtering (price, availability, etc.)
- [ ] Provider availability calendar
- [ ] Booking system
- [ ] Mobile app (React Native)
- [ ] Multi-language support
- [ ] Advanced analytics for admins
- [ ] Service provider app with job notifications

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For support, email support@neighborhoodservices.com or create an issue on GitHub.

## 🎓 Learning Resources

- [MongoDB Documentation](https://docs.mongodb.com/)
- [Express.js Guide](https://expressjs.com/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Zustand Store](https://github.com/pmndrs/zustand)

---

**Built with ❤️ for Small Towns & Villages**
