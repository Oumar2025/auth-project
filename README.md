# Authentication & Authorization System

A complete authentication and authorization system using Node.js, Express, MongoDB, and JWT.

## Features

- ✅ User registration & login with JWT
- ✅ Role-based access control (Admin/Member)
- ✅ Ownership-based permissions
- ✅ Public read-only access to articles
- ✅ Protected API endpoints
- ✅ MongoDB database integration

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Articles
- `GET /api/articles` - Get all articles (public)
- `GET /api/articles/:id` - Get single article (public)
- `POST /api/articles` - Create article (requires login)
- `PUT /api/articles/:id` - Update article (owner or admin only)
- `DELETE /api/articles/:id` - Delete article (owner or admin only)
- `GET /api/articles/my-articles` - Get my articles (member only)

## User Roles

1. **Public Users** (no login):
   - Can only READ articles

2. **Member Users**:
   - Can CREATE articles
   - Can READ all articles
   - Can UPDATE/DELETE only THEIR OWN articles

3. **Admin Users**:
   - Can CREATE articles
   - Can READ all articles
   - Can UPDATE/DELETE ANY articles

## Installation

1. Clone repository
2. Install dependencies: `npm install`
3. Set up MongoDB Atlas and update `.env` file
4. Start server: `npm run dev`

## Environment Variables

Create `.env` file: