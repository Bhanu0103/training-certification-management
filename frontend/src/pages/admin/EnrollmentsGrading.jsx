import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  Paper, 
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Select,
  MenuItem,
  FormControl,
  Chip,
  Alert
} from '@mui/material';
import api from '../../api';

// A subcomponent to fetch and render Employee name dynamically to avoid fetching all employees
const EmployeeName = ({ employeeId }) => {
  const [name, setName] = useState('Loading...');

  useEffect(() => {
    const fetchName = async () => {
      try {
        const response = await api.get(`/api/auth/${employeeId}`);
        setName(response.data.name);
      } catch (err) {
        setName(`Employee #${employeeId}`);
      }
    };
    fetchName();
  }, [employeeId]);

  return <span>{name}</span>;
};

const EnrollmentsGrading = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [courses, setCourses] = useState({});
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      // 1. Fetch all enrollments
      const enrollRes = await api.get('/api/enrollments');
      setEnrollments(enrollRes.data);

      // 2. Fetch all courses to map course titles
      const coursesRes = await api.get('/api/courses');
      const coursesMap = {};
      coursesRes.data.forEach(course => {
        coursesMap[course.courseId] = course;
      });
      setCourses(coursesMap);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch enrollment database.');
    }
  };

  const handleStatusChange = async (enrollmentId, newStatus) => {
    setError('');
    setSuccess('');
    try {
      await api.put(`/api/enrollments/${enrollmentId}/status`, { completionStatus: newStatus });
      setSuccess(`Enrollment status updated to ${newStatus} successfully!`);
      
      // Update local state
      setEnrollments(prev => 
        prev.map(e => e.enrollmentId === enrollmentId ? { ...e, completionStatus: newStatus } : e)
      );
    } catch (err) {
      console.error(err);
      setError('Failed to update enrollment status.');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'COMPLETED': return 'success';
      case 'IN_PROGRESS': return 'warning';
      case 'ENROLLED': return 'primary';
      case 'NOT_COMPLETED': return 'error';
      default: return 'default';
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight="bold">
          Enrollments & Grading Center
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Track employee training progress and update completion status to issue certificates.
        </Typography>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 3 }} onClose={() => setSuccess('')}>{success}</Alert>}

      <Paper sx={{ width: '100%', borderRadius: 3, boxShadow: 3, overflow: 'hidden' }}>
        <TableContainer>
          <Table>
            <TableHead sx={{ bgcolor: 'grey.50' }}>
              <TableRow>
                <TableCell>Enrollment ID</TableCell>
                <TableCell>Employee Name</TableCell>
                <TableCell>Course Title</TableCell>
                <TableCell>Enrollment Date</TableCell>
                <TableCell>Current Status</TableCell>
                <TableCell align="right">Update Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {enrollments.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 3 }}>
                    No enrollments recorded in the system yet.
                  </TableCell>
                </TableRow>
              ) : (
                enrollments.map((enrollment) => {
                  const course = courses[enrollment.courseId];
                  
                  return (
                    <TableRow key={enrollment.enrollmentId} hover>
                      <TableCell>{enrollment.enrollmentId}</TableCell>
                      <TableCell fontWeight="medium">
                        <EmployeeName employeeId={enrollment.employeeId} />
                      </TableCell>
                      <TableCell>
                        {course?.courseTitle || `Course ID: ${enrollment.courseId}`}
                      </TableCell>
                      <TableCell>
                        {new Date(enrollment.enrollmentDate).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <Chip 
                          label={enrollment.completionStatus} 
                          color={getStatusColor(enrollment.completionStatus)} 
                          size="small" 
                        />
                      </TableCell>
                      <TableCell align="right">
                        <FormControl size="small" sx={{ minWidth: 140 }}>
                          <Select
                            value={enrollment.completionStatus}
                            onChange={(e) => handleStatusChange(enrollment.enrollmentId, e.target.value)}
                          >
                            <MenuItem value="ENROLLED">Enrolled</MenuItem>
                            <MenuItem value="IN_PROGRESS">In Progress</MenuItem>
                            <MenuItem value="COMPLETED">Completed</MenuItem>
                            <MenuItem value="NOT_COMPLETED">Not Completed</MenuItem>
                          </Select>
                        </FormControl>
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

export default EnrollmentsGrading;
