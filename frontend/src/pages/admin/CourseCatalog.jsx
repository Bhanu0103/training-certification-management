import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  Button, 
  Paper, 
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  IconButton,
  Chip,
  Alert
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import ToggleOnIcon from '@mui/icons-material/ToggleOn';
import ToggleOffIcon from '@mui/icons-material/ToggleOff';
import api from '../../api';

const CourseCatalog = () => {
  const [courses, setCourses] = useState([]);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  // Form State
  const [editMode, setEditMode] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [trainerName, setTrainerName] = useState('');
  const [duration, setDuration] = useState('');
  const [difficultyLevel, setDifficultyLevel] = useState('BEGINNER');
  const [maxParticipants, setMaxParticipants] = useState(30);
  const [status, setStatus] = useState('ACTIVE');

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await api.get('/api/courses');
      setCourses(response.data);
    } catch (err) {
      console.error(err);
      setError('Failed to load course catalog.');
    }
  };

  const handleOpenAdd = () => {
    setEditMode(false);
    setCurrentId(null);
    setTitle('');
    setCategory('');
    setDescription('');
    setTrainerName('');
    setDuration('');
    setDifficultyLevel('BEGINNER');
    setMaxParticipants(30);
    setStatus('ACTIVE');
    setOpen(true);
  };

  const handleOpenEdit = (course) => {
    setEditMode(true);
    setCurrentId(course.courseId);
    setTitle(course.courseTitle);
    setCategory(course.category);
    setDescription(course.description || '');
    setTrainerName(course.trainerName || '');
    setDuration(course.duration || '');
    setDifficultyLevel(course.difficultyLevel || 'BEGINNER');
    setMaxParticipants(course.maxParticipants);
    setStatus(course.status);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const payload = {
      courseTitle: title,
      category,
      description,
      trainerName,
      duration,
      difficultyLevel,
      maxParticipants,
      status
    };

    try {
      if (editMode) {
        await api.put(`/api/courses/${currentId}`, payload);
        setSuccess('Course updated successfully.');
      } else {
        await api.post('/api/courses', payload);
        setSuccess('Course created successfully.');
      }
      handleClose();
      fetchCourses();
    } catch (err) {
      console.error(err);
      setError('Failed to save course. Ensure all details are correct.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this course?')) return;
    setError('');
    setSuccess('');
    try {
      await api.delete(`/api/courses/${id}`);
      setSuccess('Course deleted successfully.');
      fetchCourses();
    } catch (err) {
      console.error(err);
      setError('Failed to delete course. It may have active enrollments.');
    }
  };

  const toggleStatus = async (id, currentStatus) => {
    const nextStatus = currentStatus === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
    setError('');
    setSuccess('');
    try {
      await api.patch(`/api/courses/${id}/status?status=${nextStatus}`);
      setSuccess(`Course is now ${nextStatus.toLowerCase()}.`);
      fetchCourses();
    } catch (err) {
      console.error(err);
      setError('Failed to toggle course status.');
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" fontWeight="bold">
            Course Catalog Management
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage course listings, details, and active status states.
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleOpenAdd}
          sx={{ fontWeight: 'bold' }}
        >
          Add Course
        </Button>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 3 }} onClose={() => setSuccess('')}>{success}</Alert>}

      <Paper sx={{ width: '100%', borderRadius: 3, boxShadow: 3, overflow: 'hidden' }}>
        <TableContainer>
          <Table>
            <TableHead sx={{ bgcolor: 'grey.50' }}>
              <TableRow>
                <TableCell>Title</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Difficulty</TableCell>
                <TableCell>Trainer</TableCell>
                <TableCell>Max Capacity</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {courses.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} align="center" sx={{ py: 3 }}>
                    No courses found. Add a course to start!
                  </TableCell>
                </TableRow>
              ) : (
                courses.map((course) => (
                  <TableRow key={course.courseId} hover>
                    <TableCell fontWeight="bold">{course.courseTitle}</TableCell>
                    <TableCell>{course.category}</TableCell>
                    <TableCell>
                      <Chip label={course.difficultyLevel} size="small" />
                    </TableCell>
                    <TableCell>{course.trainerName}</TableCell>
                    <TableCell>{course.maxParticipants}</TableCell>
                    <TableCell>
                      <Chip 
                        label={course.status} 
                        color={course.status === 'ACTIVE' ? 'success' : 'default'} 
                        size="small" 
                        fontWeight="bold"
                      />
                    </TableCell>
                    <TableCell align="right">
                      <IconButton 
                        color="primary" 
                        onClick={() => toggleStatus(course.courseId, course.status)}
                        title={course.status === 'ACTIVE' ? "Deactivate" : "Activate"}
                      >
                        {course.status === 'ACTIVE' ? <ToggleOnIcon color="success" /> : <ToggleOffIcon />}
                      </IconButton>
                      <IconButton color="info" onClick={() => handleOpenEdit(course)}>
                        <EditIcon />
                      </IconButton>
                      <IconButton color="error" onClick={() => handleDelete(course.courseId)}>
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Add/Edit Dialog */}
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
        <DialogTitle fontWeight="bold">
          {editMode ? 'Edit Course' : 'Add New Course'}
        </DialogTitle>
        <Box component="form" onSubmit={handleSubmit}>
          <DialogContent dividers>
            <TextField
              margin="dense"
              required
              fullWidth
              label="Course Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              sx={{ mb: 2 }}
            />
            <TextField
              margin="dense"
              required
              fullWidth
              label="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              sx={{ mb: 2 }}
            />
            <TextField
              margin="dense"
              fullWidth
              multiline
              rows={3}
              label="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              sx={{ mb: 2 }}
            />
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <TextField
                  margin="dense"
                  fullWidth
                  label="Trainer Name"
                  value={trainerName}
                  onChange={(e) => setTrainerName(e.target.value)}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  margin="dense"
                  fullWidth
                  label="Duration (e.g., 10 hours)"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                />
              </Grid>
            </Grid>
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={6}>
                <TextField
                  select
                  margin="dense"
                  fullWidth
                  label="Difficulty Level"
                  value={difficultyLevel}
                  onChange={(e) => setDifficultyLevel(e.target.value)}
                >
                  <MenuItem value="BEGINNER">Beginner</MenuItem>
                  <MenuItem value="INTERMEDIATE">Intermediate</MenuItem>
                  <MenuItem value="ADVANCED">Advanced</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={6}>
                <TextField
                  margin="dense"
                  fullWidth
                  type="number"
                  label="Maximum Capacity"
                  value={maxParticipants}
                  onChange={(e) => setMaxParticipants(parseInt(e.target.value))}
                />
              </Grid>
            </Grid>
            <TextField
              select
              margin="dense"
              fullWidth
              label="Status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              sx={{ mt: 2 }}
            >
              <MenuItem value="ACTIVE">Active</MenuItem>
              <MenuItem value="INACTIVE">Inactive</MenuItem>
            </TextField>
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button onClick={handleClose}>Cancel</Button>
            <Button type="submit" variant="contained">
              Save Course
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </Container>
  );
};

export default CourseCatalog;
