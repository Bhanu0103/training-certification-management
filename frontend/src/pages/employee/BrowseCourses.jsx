import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  Grid, 
  Card, 
  CardContent, 
  CardActions, 
  Button, 
  TextField, 
  Chip, 
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
  List,
  ListItem,
  ListItemText
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import GroupIcon from '@mui/icons-material/Group';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import api from '../../api';

const BrowseCourses = () => {
  const [courses, setCourses] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [userEnrollments, setUserEnrollments] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [scheduleDialogOpen, setScheduleDialogOpen] = useState(false);

  const user = JSON.parse(localStorage.getItem('user'));
  const employeeId = user?.employeeId;

  useEffect(() => {
    fetchInitialData();
  }, [employeeId]);

  const fetchInitialData = async () => {
    try {
      // 1. Fetch active courses
      const coursesRes = await api.get('/api/courses?activeOnly=true');
      setCourses(coursesRes.data);
      setFilteredCourses(coursesRes.data);

      // 2. Fetch all schedules
      const schedulesRes = await api.get('/api/schedules');
      setSchedules(schedulesRes.data);

      // 3. Fetch user enrollments (to check existing enrollments)
      const enrollRes = await api.get(`/api/enrollments/employee/${employeeId}`);
      setUserEnrollments(enrollRes.data.map(e => e.courseId));
    } catch (err) {
      console.error(err);
      setError('Failed to fetch course catalog. Please try again.');
    }
  };

  // Search logic
  const handleSearch = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    if (!query) {
      setFilteredCourses(courses);
    } else {
      const lower = query.toLowerCase();
      setFilteredCourses(
        courses.filter(
          c => c.courseTitle.toLowerCase().includes(lower) || 
               c.category.toLowerCase().includes(lower)
        )
      );
    }
  };

  // Enroll in a course
  const handleEnroll = async (courseId) => {
    setError('');
    setSuccess('');
    try {
      await api.post('/api/enrollments/enroll', { employeeId, courseId });
      setSuccess('Enrollment successful! You have been signed up for this training.');
      
      // Refresh enrollments list
      setUserEnrollments(prev => [...prev, courseId]);
      
      // Scroll to top to see success message
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message || 
        'Enrollment failed. The class may be full or inactive.'
      );
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Open Schedule Dialog
  const handleViewSchedule = (course) => {
    const courseSchedules = schedules.filter(s => s.courseId === course.courseId);
    setSelectedCourse({ ...course, schedules: courseSchedules });
    setScheduleDialogOpen(true);
  };

  const getDifficultyColor = (level) => {
    switch (level?.toUpperCase()) {
      case 'BEGINNER': return 'success';
      case 'INTERMEDIATE': return 'warning';
      case 'ADVANCED': return 'error';
      default: return 'default';
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight="bold" sx={{ mb: 1 }}>
          Browse Training Courses
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Find and enroll in upcoming learning programs and certification classes.
        </Typography>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 3 }} onClose={() => setSuccess('')}>{success}</Alert>}

      {/* Search and Filters */}
      <Box sx={{ mb: 4, display: 'flex', gap: 2 }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search by course title or category..."
          value={searchQuery}
          onChange={handleSearch}
          InputProps={{
            startAdornment: <SearchIcon color="action" sx={{ mr: 1 }} />,
          }}
        />
      </Box>

      {/* Course Cards Grid */}
      <Grid container spacing={3}>
        {filteredCourses.length === 0 ? (
          <Grid item xs={12} sx={{ textAlign: 'center', py: 6 }}>
            <Typography variant="h6" color="text.secondary">
              No active courses found matching your criteria.
            </Typography>
          </Grid>
        ) : (
          filteredCourses.map((course) => {
            const isEnrolled = userEnrollments.includes(course.courseId);
            const courseSchedules = schedules.filter(s => s.courseId === course.courseId);
            
            return (
              <Grid item xs={12} sm={6} md={4} key={course.courseId}>
                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', borderRadius: 3, boxShadow: 3, transition: '0.2s', '&:hover': { boxShadow: 6 } }}>
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                      <Chip label={course.category} color="primary" size="small" variant="outlined" />
                      <Chip 
                        label={course.difficultyLevel || 'BEGINNER'} 
                        color={getDifficultyColor(course.difficultyLevel)} 
                        size="small" 
                      />
                    </Box>
                    <Typography variant="h6" fontWeight="bold" gutterBottom>
                      {course.courseTitle}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2, height: 60, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {course.description || 'No description provided.'}
                    </Typography>
                    
                    <Divider sx={{ my: 1.5 }} />

                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1, gap: 1 }}>
                      <AccessTimeIcon fontSize="small" color="action" />
                      <Typography variant="body2" color="text.secondary">
                        Duration: {course.duration || 'N/A'}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1, gap: 1 }}>
                      <GroupIcon fontSize="small" color="action" />
                      <Typography variant="body2" color="text.secondary">
                        Max Capacity: {course.maxParticipants} participants
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <CalendarTodayIcon fontSize="small" color="action" />
                      <Typography variant="body2" color="text.secondary">
                        {courseSchedules.length} Scheduled Sessions
                      </Typography>
                    </Box>
                  </CardContent>
                  <CardActions sx={{ p: 2, pt: 0, justifyContent: 'space-between' }}>
                    <Button 
                      size="small" 
                      onClick={() => handleViewSchedule(course)}
                    >
                      View Schedule
                    </Button>
                    <Button
                      variant={isEnrolled ? "outlined" : "contained"}
                      color={isEnrolled ? "success" : "primary"}
                      disabled={isEnrolled}
                      onClick={() => handleEnroll(course.courseId)}
                    >
                      {isEnrolled ? "Enrolled" : "Enroll"}
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            );
          })
        )}
      </Grid>

      {/* Schedule Details Dialog */}
      <Dialog 
        open={scheduleDialogOpen} 
        onClose={() => setScheduleDialogOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3 } }}
      >
        <DialogTitle fontWeight="bold">
          {selectedCourse?.courseTitle} - Schedule
        </DialogTitle>
        DialogContent
        <DialogContent dividers>
          {selectedCourse?.schedules.length === 0 ? (
            <Typography variant="body1" align="center" sx={{ py: 3, color: 'text.secondary' }}>
              No training sessions are currently scheduled for this course. Check back later!
            </Typography>
          ) : (
            <List>
              {selectedCourse?.schedules.map((sch, index) => (
                <Box key={sch.scheduleId}>
                  <ListItem sx={{ py: 2 }}>
                    <ListItemText
                      primary={
                        <Typography fontWeight="bold" color="primary.main">
                          Date: {new Date(sch.trainingDate).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                        </Typography>
                      }
                      secondary={
                        <Box sx={{ mt: 1 }}>
                          <Typography variant="body2" color="text.primary">
                            Time: {sch.startTime} - {sch.endTime}
                          </Typography>
                          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                            Trainer: {sch.trainer}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            Mode: <Chip label={sch.trainingMode} size="small" color={sch.trainingMode === 'ONLINE' ? 'secondary' : 'default'} sx={{ height: 18 }} />
                          </Typography>
                          {sch.meetingLinkOrVenue && (
                            <Typography variant="body2" fontWeight="medium" color="text.primary" sx={{ mt: 0.5 }}>
                              {sch.trainingMode === 'ONLINE' ? 'Link: ' : 'Venue: '} 
                              {sch.trainingMode === 'ONLINE' ? (
                                <a href={sch.meetingLinkOrVenue} target="_blank" rel="noopener noreferrer">{sch.meetingLinkOrVenue}</a>
                              ) : sch.meetingLinkOrVenue}
                            </Typography>
                          )}
                        </Box>
                      }
                    />
                  </ListItem>
                  {index < selectedCourse.schedules.length - 1 && <Divider />}
                </Box>
              ))}
            </List>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setScheduleDialogOpen(false)}>Close</Button>
          {selectedCourse && !userEnrollments.includes(selectedCourse.courseId) && (
            <Button 
              variant="contained" 
              onClick={() => {
                handleEnroll(selectedCourse.courseId);
                setScheduleDialogOpen(false);
              }}
            >
              Enroll Now
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default BrowseCourses;
