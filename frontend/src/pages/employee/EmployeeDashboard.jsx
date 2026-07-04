import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  Grid, 
  Card, 
  CardContent, 
  Button, 
  Chip, 
  LinearProgress, 
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Alert
} from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import SchoolIcon from '@mui/icons-material/School';
import api from '../../api';

const EmployeeDashboard = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [courses, setCourses] = useState({});
  const [certificates, setCertificates] = useState([]);
  const [error, setError] = useState('');
  const [downloading, setDownloading] = useState(null);

  const user = JSON.parse(localStorage.getItem('user'));
  const employeeId = user?.employeeId;

  useEffect(() => {
    fetchData();
  }, [employeeId]);

  const fetchData = async () => {
    try {
      // 1. Fetch enrollments
      const enrollRes = await api.get(`/api/enrollments/employee/${employeeId}`);
      setEnrollments(enrollRes.data);

      // 2. Fetch all courses (to map courseId to details)
      const coursesRes = await api.get('/api/courses');
      const coursesMap = {};
      coursesRes.data.forEach(course => {
        coursesMap[course.courseId] = course;
      });
      setCourses(coursesMap);

      // 3. Fetch certificates
      const certsRes = await api.get(`/api/certificates/employee/${employeeId}`);
      setCertificates(certsRes.data);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch dashboard data. Please try again later.');
    }
  };

  const downloadCertificate = async (courseId, certNumber) => {
    // Find certificate id
    const cert = certificates.find(c => c.courseId === courseId);
    if (!cert) {
      alert('Certificate details not found.');
      return;
    }
    
    setDownloading(cert.certificateId);
    try {
      const response = await api.get(`/api/certificates/${cert.certificateId}/download`, {
        responseType: 'blob',
      });
      
      // Create download link
      const blob = new Blob([response.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `Certificate-${certNumber}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
      alert('Failed to download certificate PDF. Please try again.');
    } finally {
      setDownloading(null);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'COMPLETED': return 'success';
      case 'IN_PROGRESS': return 'warning';
      case 'ENROLLED': return 'primary';
      default: return 'default';
    }
  };

  // Calculate progress stats
  const total = enrollments.length;
  const completed = enrollments.filter(e => e.completionStatus === 'COMPLETED').length;
  const progressPercent = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h4" fontWeight="bold">
          Welcome back, {user?.name}!
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Dept: {user?.department || 'General'}
        </Typography>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Progress Card */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%', borderRadius: 3, boxShadow: 3 }}>
            <CardContent>
              <Typography variant="h6" color="text.secondary" gutterBottom>
                Overall Progress
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', my: 2 }}>
                <SchoolIcon color="primary" sx={{ fontSize: 40, mr: 2 }} />
                <Box sx={{ width: '100%' }}>
                  <Typography variant="h4" fontWeight="bold">
                    {progressPercent}%
                  </Typography>
                  <LinearProgress variant="determinate" value={progressPercent} sx={{ height: 10, borderRadius: 5, mt: 1 }} />
                </Box>
              </Box>
              <Typography variant="body2" color="text.secondary">
                {completed} out of {total} courses completed
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Certificates Count Card */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%', borderRadius: 3, boxShadow: 3 }}>
            <CardContent>
              <Typography variant="h6" color="text.secondary" gutterBottom>
                Certificates Earned
              </Typography>
              <Typography variant="h3" fontWeight="bold" color="primary.main" sx={{ my: 2 }}>
                {certificates.length}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Keep up the good work to earn more credentials!
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Current Active Enrollments */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%', borderRadius: 3, boxShadow: 3 }}>
            <CardContent>
              <Typography variant="h6" color="text.secondary" gutterBottom>
                Enrolled Programs
              </Typography>
              <Typography variant="h3" fontWeight="bold" color="warning.main" sx={{ my: 2 }}>
                {enrollments.filter(e => e.completionStatus !== 'COMPLETED').length}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Active training sessions currently in progress
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Enrollments Table */}
      <Paper sx={{ width: '100%', borderRadius: 3, boxShadow: 3, overflow: 'hidden' }}>
        <Box sx={{ px: 3, py: 2, bg: 'grey.100', borderBottom: '1px solid', borderColor: 'grey.300' }}>
          <Typography variant="h6" fontWeight="bold">
            My Training Catalog & Status
          </Typography>
        </Box>
        <TableContainer>
          <Table>
            <TableHead sx={{ bgcolor: 'grey.50' }}>
              <TableRow>
                <TableCell>Course Title</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Duration</TableCell>
                <TableCell>Enrollment Date</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {enrollments.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 3 }}>
                    You are not enrolled in any courses yet. Go to "Browse Courses" to sign up!
                  </TableCell>
                </TableRow>
              ) : (
                enrollments.map((enrollment) => {
                  const course = courses[enrollment.courseId];
                  const hasCert = certificates.find(c => c.courseId === enrollment.courseId);
                  
                  return (
                    <TableRow key={enrollment.enrollmentId} hover>
                      <TableCell fontWeight="medium">
                        {course?.courseTitle || `Course ID: ${enrollment.courseId}`}
                      </TableCell>
                      <TableCell>{course?.category || '-'}</TableCell>
                      <TableCell>{course?.duration || '-'}</TableCell>
                      <TableCell>
                        {new Date(enrollment.enrollmentDate).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <Chip 
                          label={enrollment.completionStatus} 
                          color={getStatusColor(enrollment.completionStatus)} 
                          size="small" 
                          fontWeight="bold"
                        />
                      </TableCell>
                      <TableCell align="right">
                        {enrollment.completionStatus === 'COMPLETED' && hasCert ? (
                          <Button
                            variant="outlined"
                            color="success"
                            size="small"
                            startIcon={<DownloadIcon />}
                            disabled={downloading === hasCert.certificateId}
                            onClick={() => downloadCertificate(enrollment.courseId, hasCert.certificateNumber)}
                          >
                            {downloading === hasCert.certificateId ? 'Downloading...' : 'Certificate'}
                          </Button>
                        ) : enrollment.completionStatus === 'ENROLLED' ? (
                          <Button
                            variant="text"
                            size="small"
                            startIcon={<PlayArrowIcon />}
                            disabled
                          >
                            Pending Class
                          </Button>
                        ) : (
                          <Typography variant="body2" color="text.secondary">
                            Ongoing
                          </Typography>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Container>
  );
};

export default EmployeeDashboard;
