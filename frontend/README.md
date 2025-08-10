# Login Page Frontend

A modern React frontend application built with Tailwind CSS that integrates with your existing Node.js backend authentication system.

## Features

- 🚀 **Modern React 18** with functional components and hooks
- 🎨 **Tailwind CSS** for beautiful, responsive design
- 🔐 **Complete Authentication System** (Login, Signup, Password Reset, Email Verification)
- 📱 **Responsive Design** that works on all devices
- 🔒 **Protected Routes** with authentication guards
- 📊 **User Dashboard** with profile information
- 🎯 **Form Validation** with error handling
- 🔔 **Toast Notifications** for user feedback
- 🎭 **Loading States** and smooth transitions

## Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **State Management**: React Context API
- **Icons**: React Icons (Feather Icons)
- **Notifications**: React Hot Toast

## Prerequisites

- Node.js (version 16 or higher)
- npm or yarn
- Your backend server running on port 5000

## Installation

1. **Navigate to the frontend directory:**

   ```bash
   cd frontend
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the development server:**

   ```bash
   npm run dev
   ```

4. **Open your browser and visit:**
   ```
   http://localhost:3000
   ```

## Project Structure

```
frontend/
├── src/
│   ├── components/          # React components
│   │   ├── Login.jsx       # Login form
│   │   ├── Signup.jsx      # Registration form
│   │   ├── Dashboard.jsx   # User dashboard
│   │   ├── Navbar.jsx      # Navigation bar
│   │   ├── ForgotPassword.jsx    # Password reset request
│   │   ├── ResetPassword.jsx     # Password reset form
│   │   ├── VerifyEmail.jsx       # Email verification
│   │   └── ProtectedRoute.jsx    # Route protection
│   ├── contexts/           # React contexts
│   │   └── AuthContext.jsx # Authentication context
│   ├── App.jsx             # Main app component
│   ├── main.jsx            # App entry point
│   └── index.css           # Global styles
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind CSS configuration
└── postcss.config.js       # PostCSS configuration
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Backend Integration

The frontend is configured to communicate with your backend API:

- **Base URL**: `/api` (proxied to `http://localhost:5000`)
- **Authentication**: Uses HTTP-only cookies for JWT tokens
- **CORS**: Configured to work with your Express backend

## API Endpoints Used

- `POST /api/signup` - User registration
- `POST /api/login` - User authentication
- `POST /api/logout` - User logout
- `GET /api/check-auth` - Check authentication status
- `POST /api/verify-email` - Email verification
- `POST /api/forgot-password` - Password reset request
- `POST /api/reset-password/:token` - Password reset

## Customization

### Colors

Modify the primary color scheme in `tailwind.config.js`:

```javascript
colors: {
  primary: {
    50: '#eff6ff',
    100: '#dbeafe',
    500: '#3b82f6',  // Main primary color
    600: '#2563eb',
    700: '#1d4ed8',
  }
}
```

### Components

All components use Tailwind CSS utility classes and can be easily customized by modifying the className attributes.

### Styling

Custom CSS classes are defined in `src/index.css` using Tailwind's `@layer components` directive.

## Features in Detail

### Authentication Flow

1. **Signup**: User creates account → Email verification required
2. **Login**: User authenticates → Redirected to dashboard
3. **Email Verification**: 6-digit code verification
4. **Password Reset**: Forgot password → Email link → New password

### Protected Routes

- Dashboard is only accessible to authenticated users
- Automatic redirect to login for unauthenticated users
- Loading states during authentication checks

### Form Validation

- Real-time validation with error messages
- Password strength requirements
- Email format validation
- Required field validation

### Responsive Design

- Mobile-first approach
- Responsive grid layouts
- Touch-friendly form inputs
- Adaptive navigation

## Troubleshooting

### Common Issues

1. **Backend Connection Error**

   - Ensure your backend server is running on port 5000
   - Check that the proxy configuration in `vite.config.js` is correct

2. **Authentication Issues**

   - Verify that cookies are enabled in your browser
   - Check that your backend is setting cookies correctly

3. **Build Errors**
   - Clear `node_modules` and reinstall dependencies
   - Ensure Node.js version is 16 or higher

### Development Tips

- Use the browser's developer tools to monitor network requests
- Check the console for any JavaScript errors
- Verify that Tailwind CSS classes are being applied correctly

## Deployment

1. **Build the application:**

   ```bash
   npm run build
   ```

2. **The built files will be in the `dist/` directory**

3. **Deploy the contents of the `dist/` directory to your web server**

4. **Update the API base URL in production if needed**

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.
