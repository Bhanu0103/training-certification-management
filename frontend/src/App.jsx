import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom';
import { 
  ThemeProvider, 
  createTheme, 
  CssBaseline, 
  AppBar, 
  Toolbar, 
  Typography, 
  Button, 
  Box, 
  Container 
} from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import SchoolIcon from '@mui/icons-material/School';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import EmployeeDashboard from './pages/employee/EmployeeDashboard';
import BrowseCourses from './pages/employee/BrowseCourses';
import AdminDashboard from './pages/admin/AdminDashboard';
import CourseCatalog from './pages/admin/CourseCatalog';
import EnrollmentsGrading from './pages/admin/EnrollmentsGrading';

// Route Guards
import ProtectedRoute from './components/ProtectedRoute';

// Custom Premium Theme Design
const theme = createTheme({
  palette: {
    primary: {
      main: '#1a237e', // Deep royal indigo
    },
    secondary: {
      main: '#c5a059', // Elegant gold tone
    },
    background: {
      default: '#f4f6f9',
    },
  },
  typography: {
    fontFamily: '"Outfit", "Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
  },
});

// Navigation layout wrapper
const Layout = ({ children }) => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const user = token ? JSON.parse(localStorage.getItem('user')) : null;

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppBar position="static" color="primary" elevation={2}>
        <Container maxWidth="lg">
          <Toolbar disableGutters>
            <SchoolIcon sx={{ mr: 2, display: 'flex' }} />
            <Typography
              variant="h6"
              noWrap
              component={Link}
              to="/"
              sx={{
                mr: 2,
                display: 'flex',
                fontWeight: 700,
                color: 'inherit',
                textDecoration: 'none',
                flexGrow: 1,
              }}
            >
              TRAINING HUB
            </Typography>

            {user && (
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                {user.role === 'ROLE_ADMIN' ? (
                  <>
                    <Button color="inherit" component={Link} to="/admin">
                      Dashboard
                    </Button>
                    <Button color="inherit" component={Link} to="/admin/courses">
                      Courses
                    </Button>
                    <Button color="inherit" component={Link} to="/admin/enrollments">
                      Enrollments
                    </Button>
                  </>
                ) : (
                  <>
                    <Button color="inherit" component={Link} to="/employee">
                      My Dashboard
                    </Button>
                    <Button color="inherit" component={Link} to="/employee/browse">
                      Browse Courses
                    </Button>
                  </>
                )}
                
                <Typography variant="body2" sx={{ ml: 2, opacity: 0.9, borderLeft: '1px solid white', pl: 2 }}>
                  Hi, {user.name} ({user.role === 'ROLE_ADMIN' ? 'Admin' : 'Employee'})
                </Typography>
                
                <Button 
                  color="secondary" 
                  variant="contained" 
                  size="small" 
                  onClick={handleLogout}
                  startIcon={<LogoutIcon />}
                  sx={{ ml: 1, fontWeight: 'bold' }}
                >
                  Logout
                </Button>
              </Box>
            )}
          </Toolbar>
        </Container>
      </AppBar>
      <Box sx={{ flexGrow: 1, py: 3 }}>
        {children}
      </Box>
    </Box>
  );
};

// Root index redirect router
const RootRedirect = () => {
  const token = localStorage.getItem('token');
  if (!token) return <Navigate to="/login" replace />;

  const user = JSON.parse(localStorage.getItem('user'));
  if (user?.role === 'ROLE_ADMIN') {
    return <Navigate to="/admin" replace />;
  }
  return <Navigate to="/employee" replace />;
};

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected Employee Routes */}
          <Route 
            path="/employee" 
            element={
              <ProtectedRoute allowedRoles={['ROLE_EMPLOYEE', 'ROLE_ADMIN']}>
                <Layout><EmployeeDashboard /></Layout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/employee/browse" 
            element={
              <ProtectedRoute allowedRoles={['ROLE_EMPLOYEE', 'ROLE_ADMIN']}>
                <Layout><BrowseCourses /></Layout>
              </ProtectedRoute>
            } 
          />

          {/* Protected Admin Routes */}
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
                <Layout><AdminDashboard /></Layout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/courses" 
            element={
              <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
                <Layout><CourseCatalog /></Layout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/enrollments" 
            element={
              <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
                <Layout><EnrollmentsGrading /></Layout>
              </ProtectedRoute>
            } 
          />

          {/* Root Redirect handler */}
          <Route path="/" element={<RootRedirect />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
