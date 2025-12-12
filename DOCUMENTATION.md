# Project Documentation: Authentication & Authorization System

## Project Overview
This project implements a complete authentication and authorization system using middleware in Node.js/Express.

## Learning Objectives
- Understand middleware architecture
- Implement JWT-based authentication
- Create role-based access control (RBAC)
- Implement ownership-based permissions
- Build RESTful APIs with proper security

## File Structure Details

### 1. Middleware (`src/middleware/`)
- **`auth.js`**: Authentication middleware
  - Extracts JWT token from Authorization header
  - Verifies token validity
  - Attaches user object to request

- **`authorize.js`**: Authorization middleware
  - `authorize()`: Checks user roles (admin/member)
  - `checkArticleOwnership()`: Verifies user owns the resource

### 2. Models (`src/models/`)
- **`User.js`**: User schema with:
  - username, email, password (hashed)
  - role: 'admin' or 'member' (default: 'member')
  - Password hashing with bcrypt

- **`Article.js`**: Article schema with:
  - title, content, isPublished
  - author: Reference to User model
  - Timestamps for created/updated

### 3. Controllers (`src/controllers/`)
- **`authController.js`**: Authentication logic
  - `register()`: Create new user with hashed password
  - `login()`: Authenticate user and return JWT
  - `getMe()`: Get current user info

- **`articleController.js`**: Article business logic
  - Public: `getArticles()`, `getArticle()`
  - Protected: `createArticle()`, `updateArticle()`, `deleteArticle()`
  - User-specific: `getMyArticles()`

### 4. Routes (`src/routes/`)
- **`authRoutes.js`**: Authentication endpoints
- **`articleRoutes.js`**: Article endpoints with middleware protection

## Security Features
1. **Password Hashing**: bcryptjs for secure password storage
2. **JWT Tokens**: Stateless authentication with expiration
3. **Input Validation**: Mongoose schema validation
4. **Error Handling**: Comprehensive error responses
5. **Environment Variables**: Sensitive data protection

## Testing Strategy
The project was tested with:
1. Manual API testing with PowerShell/curl
2. Automated JavaScript tests
3. Edge case testing (invalid tokens, malformed JSON)
4. Permission testing (member vs admin access)

## Deployment Considerations
1. Use environment variables for secrets
2. Implement rate limiting in production
3. Add CORS configuration for frontend
4. Use HTTPS in production
5. Regular security audits

## Future Enhancements
1. Add email verification
2. Implement password reset functionality
3. Add pagination for articles
4. Implement search functionality
5. Add API rate limiting
6. Create frontend interface
