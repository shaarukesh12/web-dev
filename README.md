# SocialSpark - Social Media Content Generator Dashboard

A modern, responsive React application for generating and scheduling social media content with a beautiful gradient blue-purple theme.

## 🚀 Features

- **Modern UI/UX**: Gradient theme with professional design
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Mobile-first approach with hamburger menu
- **Pages**:
  - Login/Signup
  - Dashboard with quick stats
  - AI Content Generator
  - Content Scheduler with calendar view
  - Analytics Dashboard
  - Profile Settings
- **Animations**: Smooth transitions using Framer Motion
- **Icons**: Lucide React icons throughout

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Routing
- **Framer Motion** - Animations
- **Lucide React** - Icons

## 📦 Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Preview production build:**
   ```bash
   npm run preview
   ```

## 🎨 Design Features

- **Color Scheme**: Indigo to Purple gradient theme
- **Typography**: Inter and Poppins fonts
- **Components**: Rounded corners, soft shadows, hover animations
- **Layout**: Two-column layout with fixed sidebar and main content area
- **Mobile**: Responsive sidebar that collapses into hamburger menu

## 📁 Project Structure

```
socialspark/
├── src/
│   ├── components/
│   │   ├── DashboardLayout.jsx
│   │   ├── Navbar.jsx
│   │   └── Sidebar.jsx
│   ├── context/
│   │   └── DarkModeContext.jsx
│   ├── pages/
│   │   ├── Analytics.jsx
│   │   ├── AIGenerator.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Login.jsx
│   │   ├── Profile.jsx
│   │   ├── Schedule.jsx
│   │   └── Signup.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 🎯 Usage

1. Navigate to `http://localhost:5173` after starting the dev server
2. The app will redirect to login (currently set to always authenticate for demo)
3. Use the sidebar to navigate between different sections
4. Toggle dark mode using the moon/sun icon in the navbar
5. Explore all the features across different pages

## 🔧 Customization

### Changing Colors
Edit the gradient colors in `tailwind.config.js` or use Tailwind's color utilities directly in components.

### Adding Pages
1. Create a new component in `src/pages/`
2. Add a route in `App.jsx`
3. Add a menu item in `Sidebar.jsx`

## 📝 Notes

- Authentication is currently simulated (always authenticated)
- Dark mode preference is saved in localStorage
- All animations use Framer Motion for smooth transitions

## 📄 License

© 2025 SocialSpark. All rights reserved.
