import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  Grid, 
  Card, 
  CardContent, 
  Paper,
  Alert,
  Divider,
  LinearProgress
} from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import GroupIcon from '@mui/icons-material/Group';
import AssignmentIcon from '@mui/icons-material/Assignment';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import api from '../../api';

const AdminDashboard = () => {
  const [metrics, setMetrics] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchMetrics();
  }, []);

  const fetchMetrics = async () => {
    try {
      const response = await api.get('/api/dashboard/metrics');
      setMetrics(response.data);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch admin metrics. Make sure dashboard-service is running.');
    }
  };

  const getPercentage = (value) => {
    if (!metrics || metrics.totalEnrollments === 0) return 0;
    return Math.round((value / metrics.totalEnrollments) * 100);
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight="bold">
          Admin Analytics Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Real-time enrollment, course catalog, and certification metrics.
        </Typography>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

      {/* Metric Cards Grid */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Total Courses Card */}
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ 
            borderRadius: 3, 
            boxShadow: 3, 
            background: 'linear-gradient(135deg, #1976d2 0%, #1565c0 100%)',
            color: 'white'
          }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h6" fontWeight="medium">Courses</Typography>
                <SchoolIcon />
              </Box>
              <Typography variant="h3" fontWeight="bold" sx={{ mt: 2 }}>
                {metrics ? metrics.totalCourses : '-'}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.8, mt: 1 }}>
                {metrics ? metrics.activeCourses : '-'} Active Courses
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Total Enrollments Card */}
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ 
            borderRadius: 3, 
            boxShadow: 3, 
            background: 'linear-gradient(135deg, #ed6c02 0%, #e65100 100%)',
            color: 'white'
          }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h6" fontWeight="medium">Enrollments</Typography>
                <AssignmentIcon />
              </Box>
              <Typography variant="h3" fontWeight="bold" sx={{ mt: 2 }}>
                {metrics ? metrics.totalEnrollments : '-'}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.8, mt: 1 }}>
                Registered employees
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Certificates Card */}
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ 
            borderRadius: 3, 
            boxShadow: 3, 
            background: 'linear-gradient(135deg, #2e7d32 0%, #1b5e20 100%)',
            color: 'white'
          }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h6" fontWeight="medium">Credentials</Typography>
                <WorkspacePremiumIcon />
              </Box>
              <Typography variant="h3" fontWeight="bold" sx={{ mt: 2 }}>
                {metrics ? metrics.certificatesIssued : '-'}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.8, mt: 1 }}>
                Certificates Issued
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Enrollment Rate Card */}
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ 
            borderRadius: 3, 
            boxShadow: 3, 
            background: 'linear-gradient(135deg, #9c27b0 0%, #7b1fa2 100%)',
            color: 'white'
          }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h6" fontWeight="medium">Completion Rate</Typography>
                <GroupIcon />
              </Box>
              <Typography variant="h3" fontWeight="bold" sx={{ mt: 2 }}>
                {metrics && metrics.totalEnrollments > 0 
                  ? `${getPercentage(metrics.enrollmentsByStatus?.COMPLETED)}%` 
                  : '0%'}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.8, mt: 1 }}>
                Successful course completion
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Analytics Breakdown Grid */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 4, borderRadius: 3, boxShadow: 3 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Enrollments Status Breakdown
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Status of all employee enrollments in the system.
            </Typography>
            
            <Divider sx={{ mb: 3 }} />

            {/* Enrolled Progress Bar */}
            <Box sx={{ mb: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" fontWeight="bold">ENROLLED</Typography>
                <Typography variant="body2" color="text.secondary">
                  {metrics?.enrollmentsByStatus?.ENROLLED || 0} ({getPercentage(metrics?.enrollmentsByStatus?.ENROLLED)}%)
                </Typography>
              </Box>
              <LinearProgress 
                variant="determinate" 
                value={getPercentage(metrics?.enrollmentsByStatus?.ENROLLED)} 
                color="primary"
                sx={{ height: 10, borderRadius: 5 }}
              />
            </Box>

            {/* In Progress Bar */}
            <Box sx={{ mb: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" fontWeight="bold">IN PROGRESS</Typography>
                <Typography variant="body2" color="text.secondary">
                  {metrics?.enrollmentsByStatus?.IN_PROGRESS || 0} ({getPercentage(metrics?.enrollmentsByStatus?.IN_PROGRESS)}%)
                </Typography>
              </Box>
              <LinearProgress 
                variant="determinate" 
                value={getPercentage(metrics?.enrollmentsByStatus?.IN_PROGRESS)} 
                color="warning"
                sx={{ height: 10, borderRadius: 5 }}
              />
            </Box>

            {/* Completed Bar */}
            <Box sx={{ mb: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" fontWeight="bold">COMPLETED</Typography>
                <Typography variant="body2" color="text.secondary">
                  {metrics?.enrollmentsByStatus?.COMPLETED || 0} ({getPercentage(metrics?.enrollmentsByStatus?.COMPLETED)}%)
                </Typography>
              </Box>
              <LinearProgress 
                variant="determinate" 
                value={getPercentage(metrics?.enrollmentsByStatus?.COMPLETED)} 
                color="success"
                sx={{ height: 10, borderRadius: 5 }}
              />
            </Box>

            {/* Not Completed Bar */}
            <Box sx={{ mb: 1 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" fontWeight="bold">NOT COMPLETED</Typography>
                <Typography variant="body2" color="text.secondary">
                  {metrics?.enrollmentsByStatus?.NOT_COMPLETED || 0} ({getPercentage(metrics?.enrollmentsByStatus?.NOT_COMPLETED)}%)
                </Typography>
              </Box>
              <LinearProgress 
                variant="determinate" 
                value={getPercentage(metrics?.enrollmentsByStatus?.NOT_COMPLETED)} 
                color="error"
                sx={{ height: 10, borderRadius: 5 }}
              />
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 4, borderRadius: 3, boxShadow: 3, height: '100%' }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Quick Controls
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Operational shortcut links to manage catalogs.
            </Typography>
            <Divider sx={{ mb: 4 }} />
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Paper variant="outlined" sx={{ p: 2, textAlign: 'center', borderRadius: 2, cursor: 'pointer', '&:hover': { bgcolor: 'grey.50' } }} onClick={() => window.location.href = '/admin/courses'}>
                  <SchoolIcon color="primary" sx={{ fontSize: 32 }} />
                  <Typography variant="body2" fontWeight="bold" sx={{ mt: 1 }}>Manage Catalog</Typography>
                </Paper>
              </Grid>
              <Grid item xs={6}>
                <Paper variant="outlined" sx={{ p: 2, textAlign: 'center', borderRadius: 2, cursor: 'pointer', '&:hover': { bgcolor: 'grey.50' } }} onClick={() => window.location.href = '/admin/enrollments'}>
                  <AssignmentIcon color="success" sx={{ fontSize: 32 }} />
                  <Typography variant="body2" fontWeight="bold" sx={{ mt: 1 }}>Grade Enrollments</Typography>
                </Paper>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default AdminDashboard;
