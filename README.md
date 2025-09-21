# Online Tutoring Platform

A full-stack web application for connecting students with tutors for personalized learning sessions.

## Features

- **User Authentication**: Secure signup, login, and logout with JWT tokens and bcrypt password hashing
- **Tutor Discovery**: Browse available tutors with detailed profiles and specialties
- **Session Booking**: Book tutoring sessions with preferred dates and times
- **Student Dashboard**: View and manage booked sessions
- **Responsive Design**: Clean, modern UI that works on all devices

## Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js with Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT tokens with bcrypt password hashing
- **Styling**: Custom CSS with modern design principles

## Project Structure

```
tutoring-platform/
├── backend/
│   ├── server.js              # Main server file
│   ├── models/
│   │   ├── User.js            # User model with authentication
│   │   └── Booking.js         # Booking model
│   ├── routes/
│   │   ├── auth.js            # Authentication routes
│   │   ├── tutors.js          # Tutor data routes
│   │   └── bookings.js        # Booking management routes
│   ├── middleware/
│   │   └── auth.js            # JWT authentication middleware
│   └── data/
│       └── tutors.json        # Static tutor data
├── frontend/
│   ├── index.html             # Main HTML file
│   ├── styles.css             # CSS styling
│   └── script.js              # Frontend JavaScript
├── package.json               # Dependencies and scripts
└── README.md                  # This file
```

## Installation & Setup

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd online-tutoring-platform
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:

   ```
   MONGODB_URI=mongodb://localhost:27017/tutoring-platform
   JWT_SECRET=your-super-secret-jwt-key
   PORT=3000
   ```

4. **Start MongoDB**
   Make sure MongoDB is running on your system:

   ```bash
   # On Windows
   net start MongoDB

   # On macOS/Linux
   sudo systemctl start mongod
   ```

5. **Run the application**

   ```bash
   # Development mode with auto-restart
   npm run dev

   # Or production mode
   npm start
   ```

6. **Access the application**
   Open your browser and navigate to `http://localhost:3000`

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user info

### Tutors

- `GET /api/tutors` - Get all tutors
- `GET /api/tutors/:name` - Get specific tutor by name

### Bookings

- `POST /api/bookings` - Create a new booking
- `GET /api/bookings` - Get user's bookings
- `GET /api/bookings/:id` - Get specific booking
- `PATCH /api/bookings/:id` - Update booking status
- `DELETE /api/bookings/:id` - Delete booking

## Usage

1. **Browse Tutors**: Visit the homepage to see available tutors
2. **View Profiles**: Click "View Profile" to see detailed tutor information
3. **Sign Up/Login**: Create an account or login to book sessions
4. **Book Sessions**: Click "Book Session" to schedule a tutoring session
5. **Manage Bookings**: Use the dashboard to view and manage your bookings

## Key Features Explained

### Authentication System

- Uses JWT tokens for session management
- Passwords are hashed with bcrypt before storage
- Protected routes require valid authentication

### Database Models

- **User Model**: Stores user credentials and profile information
- **Booking Model**: Manages tutoring session bookings with references to users

### Frontend Architecture

- Single-page application with vanilla JavaScript
- Modular code organization with separate functions for each feature
- Responsive design with CSS Grid and Flexbox

### Error Handling

- Comprehensive error handling on both frontend and backend
- User-friendly error messages
- Form validation for better user experience

## Development Notes

- The application uses static JSON data for tutors (can be easily extended to use database)
- All API calls include proper error handling
- The UI is fully responsive and works on mobile devices
- Code is well-commented and organized for easy understanding

## Future Enhancements

- Real-time chat between tutors and students
- Video calling integration
- Payment processing for sessions
- Tutor rating and review system
- Advanced search and filtering for tutors
- Email notifications for bookings
- Admin dashboard for platform management

## License

This project is licensed under the MIT License.
