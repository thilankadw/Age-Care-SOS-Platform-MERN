# Age Care Backend System - Functionality and Database Report

## Executive Summary

The Age Care Backend is a comprehensive Node.js/Express.js application designed to provide emergency assistance services for elderly care. The system enables users to request emergency help, allows volunteers to respond to these requests, and facilitates communication between users through chat and review systems.

## System Architecture

### Technology Stack
- **Runtime**: Node.js
- **Framework**: Express.js v4.21.2
- **Database**: MongoDB with Mongoose ODM v8.9.2
- **Authentication**: JSON Web Tokens (JWT) v9.0.2
- **Security**: bcrypt v5.1.1 for password hashing
- **Real-time Communication**: Socket.io v4.8.1
- **Email Service**: Nodemailer v6.9.16
- **Deployment**: Vercel (configured)

### Project Structure
```
agecare-backend/
├── app.js                 # Express app configuration
├── index.js              # Server entry point
├── package.json          # Dependencies and scripts
├── vercel.json           # Vercel deployment config
├── controllers/          # Business logic handlers
├── middleware/           # Custom middleware
├── models/               # MongoDB schema definitions
├── routes/               # API route definitions
└── utils/                # Utility functions
```

## Database Schema

### 1. User Model (`models/user.js`)
Stores user account information and personal details.

**Fields:**
- `firstName`: String (Required) - User's first name
- `lastName`: String (Required) - User's last name  
- `userName`: String (Required) - Unique username
- `email`: String (Required, Unique) - Email address for authentication
- `password`: String (Required) - Hashed password using bcrypt
- `dob`: Date - Date of birth
- `mobile`: String (Required) - Mobile phone number
- `gender`: String - Gender information
- `address`: String - Physical address
- `nic`: String - National Identity Card number

**Indexes:** Unique index on `email` field

### 2. Emergency Model (`models/emergency.js`)
Manages emergency requests and their lifecycle.

**Fields:**
- `userId`: ObjectId (Required) - References User model (requester)
- `message`: String - Emergency description/message
- `category`: String - Type/category of emergency
- `status`: String (Default: 'pending') - Request status (pending/accepted/completed)
- `helper`: ObjectId - References User model (volunteer helper)
- `location`: GeoJSON Point (Required) - Geographic coordinates
  - `type`: String ('Point') - GeoJSON type
  - `coordinates`: [Number] - [longitude, latitude] array

**Indexes:** 2dsphere index on `location` field for geospatial queries

### 3. Review Model (`models/review.js`)
Handles user ratings and feedback system.

**Fields:**
- `rating`: Number (Required, 1-5) - Star rating
- `comment`: String (Required, max 500 chars) - Review text
- `reviewBy`: ObjectId (Required) - References User (reviewer)
- `reviewFor`: ObjectId (Required) - References User (reviewee)
- `emergency`: ObjectId - References Emergency request
- `createdAt`: Date (Default: now) - Review timestamp

### 4. Chat Model (`models/chat.js`)
Manages messaging between users.

**Fields:**
- `sender`: ObjectId (Required) - References User (message sender)
- `receiver`: ObjectId (Required) - References User (message recipient)
- `message`: String (Required) - Chat message content
- `createdAt`: Date (Default: now) - Message timestamp

## API Functionality

### Authentication System (`/auth`)

#### User Registration (`POST /auth/register`)
**Purpose**: Creates new user accounts with secure password hashing
**Features**:
- Email uniqueness validation
- Password encryption using bcrypt (10 rounds)
- Automatic JWT token generation (access + refresh)
- Secure cookie-based refresh token storage

**Request Body**:
```json
{
  "firstName": "string",
  "lastName": "string", 
  "userName": "string",
  "email": "string",
  "password": "string",
  "dob": "date",
  "mobile": "string",
  "gender": "string",
  "address": "string",
  "nic": "string"
}
```

#### User Login (`POST /auth/login`)
**Purpose**: Authenticates existing users
**Features**:
- Email-based login
- Password verification with bcrypt
- JWT token generation with 24-hour access token
- HTTP-only refresh token cookie (2 days)

#### Token Refresh (`POST /auth/refresh-access-token`)
**Purpose**: Generates new access tokens using refresh tokens
**Features**:
- Validates refresh token authenticity
- Generates new access token without re-authentication

### Emergency Management System (`/emergency`)

#### Create Emergency Request (`POST /emergency/add-new-emergency`)
**Purpose**: Allows users to create emergency assistance requests
**Features**:
- Location-based emergency logging (GeoJSON format)
- Category-based classification
- Automatic status initialization as 'pending'

#### Accept Emergency (`POST /emergency/accept-emergency-request/:emergencyId`)
**Purpose**: Enables volunteers to accept emergency requests
**Features**:
- Prevents multiple concurrent acceptances per helper
- Updates emergency status to 'accepted'
- Sends email notification to requester with helper details
- Links helper to specific emergency request

#### Complete Emergency (`POST /emergency/complete-emergency-request/:emergencyId`)
**Purpose**: Marks emergency requests as resolved
**Features**:
- Updates status to 'completed'
- Enables review system activation

#### Emergency Listing APIs
Multiple endpoints for different emergency views:
- `GET /emergency/all-pending-emergency` - Lists all pending requests
- `GET /emergency/all-user-requested-emergency` - User's own requests
- `GET /emergency/all-user-accepted-emergency` - Requests user is helping with
- `GET /emergency/all-user-completed-emergency` - User's completed assistance

#### Emergency Details (`GET /emergency/emergency-data/:emergencyId`)
**Purpose**: Retrieves comprehensive emergency information
**Features**:
- Complete emergency data with user information
- Helper details (if assigned)
- Location and status information

### User Management (`/user`)

#### User Profile (`GET /user/profile`)
**Purpose**: Retrieves authenticated user's profile information
**Security**: Requires valid JWT token

#### Helper Profile (`GET /user/helper/:id`)
**Purpose**: Retrieves public profile of helper users
**Usage**: For displaying helper information during emergencies

### Review System (`/review`)

#### Add Review (`POST /review/add`)
**Purpose**: Enables users to rate and review helpers after completed emergencies
**Features**:
- 1-5 star rating system
- Text comments (max 500 characters)
- Links reviews to specific emergency instances
- Automatic reviewer/reviewee mapping from emergency data

#### Get Reviews (`GET /review/:id`)
**Purpose**: Retrieves all reviews for a specific user
**Features**:
- Populates reviewer usernames
- Displays chronological review history

### Chat System (`/chat`)

#### Send Message (`POST /chat/add`)
**Purpose**: Enables real-time messaging between users
**Features**:
- User validation for sender and receiver
- Timestamp tracking
- Message persistence

#### Get Chat History (`GET /chat/:senderId/:receiverId`)
**Purpose**: Retrieves conversation history between two users
**Features**:
- Bi-directional message retrieval
- Chronological ordering
- User information population

## Security Features

### Authentication & Authorization
- **JWT-based authentication**: Secure token-based user sessions
- **Password encryption**: bcrypt hashing with 10 salt rounds  
- **Token expiration**: Access tokens (24h), Refresh tokens (48h)
- **HTTP-only cookies**: Secure refresh token storage
- **Route protection**: Middleware-based authentication verification

### CORS Configuration
```javascript
const allowedOrigins = [
  'http://localhost:5174',           // Development frontend
  'https://agecare-frontend.vercel.app'  // Production frontend
];
```

### Data Validation
- Required field validation on all models
- Email uniqueness constraints
- Rating bounds (1-5 stars)
- Comment length limits (500 characters)

## Email Notification System

### Features
- Automated email notifications for emergency acceptance
- Helper contact information sharing
- Configured with Nodemailer for SMTP delivery

### Email Triggers
- Emergency request acceptance confirmation
- Helper contact details transmission to requester

## Geospatial Capabilities

### Location Management
- **GeoJSON Point storage**: Precise coordinate tracking
- **2dsphere indexing**: Optimized location-based queries
- **Coordinate format**: [longitude, latitude] arrays
- **Future capability**: Distance-based helper matching

## Real-time Communication Infrastructure

### Socket.io Integration
- **Version**: 4.8.1
- **Purpose**: Real-time chat messaging
- **Scalability**: Ready for live notifications and updates

## Deployment Configuration

### Vercel Setup
- Configured for serverless deployment
- Environment variable management
- Production-ready CORS settings
- Secure cookie configuration based on environment

## Data Flow Architecture

### Emergency Request Lifecycle
1. **Creation**: User submits emergency with location and details
2. **Discovery**: Request appears in pending emergency list
3. **Acceptance**: Volunteer accepts and gets linked as helper
4. **Notification**: Requester receives helper contact information via email
5. **Completion**: Helper marks emergency as resolved
6. **Review**: Requester can rate and review the helper's assistance

### User Interaction Flow
1. **Registration/Login**: Secure account creation and authentication
2. **Profile Management**: Personal information maintenance
3. **Emergency Management**: Request creation and status tracking
4. **Communication**: Real-time chat with helpers
5. **Feedback**: Review system for service quality assurance

## API Endpoint Summary

| Method | Endpoint | Purpose | Auth Required |
|--------|----------|---------|---------------|
| POST | `/auth/register` | User registration | No |
| POST | `/auth/login` | User authentication | No |
| POST | `/auth/refresh-access-token` | Token refresh | No |
| POST | `/emergency/add-new-emergency` | Create emergency | Yes |
| POST | `/emergency/accept-emergency-request/:id` | Accept emergency | Yes |
| POST | `/emergency/complete-emergency-request/:id` | Complete emergency | Yes |
| GET | `/emergency/all-pending-emergency` | List pending emergencies | Yes |
| GET | `/emergency/all-user-requested-emergency` | User's requests | Yes |
| GET | `/emergency/all-user-accepted-emergency` | User's accepted helps | Yes |
| GET | `/emergency/all-user-completed-emergency` | User's completed helps | Yes |
| GET | `/emergency/emergency-data/:id` | Emergency details | Yes |
| GET | `/user/profile` | User profile | Yes |
| GET | `/user/helper/:id` | Helper profile | No |
| POST | `/review/add` | Add review | Yes |
| GET | `/review/:id` | Get user reviews | No |
| POST | `/chat/add` | Send message | Yes |
| GET | `/chat/:senderId/:receiverId` | Get chat history | Yes |

## System Capabilities Summary

### Core Features
- **User Management**: Registration, authentication, profile management
- **Emergency Services**: Request creation, volunteer matching, completion tracking
- **Communication**: Real-time chat system between users
- **Review System**: Quality assurance through user feedback
- **Geolocation**: Location-based emergency services
- **Email Notifications**: Automated communication for important events

### Technical Strengths
- **Scalable Architecture**: Modular design with separated concerns
- **Security Focus**: Comprehensive authentication and data protection
- **Real-time Capabilities**: Socket.io integration for live features
- **Database Optimization**: Proper indexing and schema design
- **Deployment Ready**: Vercel configuration with environment management

### Future Enhancement Opportunities
- Push notification integration
- Advanced geospatial matching algorithms
- Multi-language support
- Emergency category-specific workflows
- Analytics and reporting features
- Integration with external emergency services

---

**Report Generated**: October 13, 2025  
**System Version**: 1.0.0  
**Database**: MongoDB with Mongoose ODM  
**Runtime**: Node.js with Express.js Framework