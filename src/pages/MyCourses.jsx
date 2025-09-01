import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Paper,
  Fade,
  CircularProgress
} from '@mui/material';
import CourseCard from '../components/courses/CourseCard';
import { coursesData } from '../data/courses';

const MyCourses = () => {
  const [followedCourses, setFollowedCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadFollowedCourses = async () => {
      setIsLoading(true);
      // Simulation d'un appel API
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Récupérer les cours suivis depuis localStorage
      const followedIds = JSON.parse(localStorage.getItem('followedCourses') || '[]');
      const courses = coursesData
        .filter(course => followedIds.includes(course.id))
        .map(course => ({ ...course, isFollowed: true }));
      
      setFollowedCourses(courses);
      setIsLoading(false);
    };

    loadFollowedCourses();
  }, []);

  const handleToggleFollow = (courseId) => {
    setFollowedCourses(prevCourses => {
      const updatedCourses = prevCourses.filter(course => course.id !== courseId);
      
      // Mettre à jour localStorage
      const followedIds = updatedCourses.map(course => course.id);
      localStorage.setItem('followedCourses', JSON.stringify(followedIds));
      
      return updatedCourses;
    });
  };

  if (isLoading) {
    return (
      <Box 
        sx={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          minHeight: '400px' 
        }}
      >
        <CircularProgress size={60} />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
        Mes Cours Suivis
      </Typography>

      <Box sx={{ mb: 2 }}>
        <Typography variant="h6" color="text.secondary">
          {followedCourses.length} cours suivi{followedCourses.length > 1 ? 's' : ''}
        </Typography>
      </Box>

      {followedCourses.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            Aucun cours suivi
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Explorez notre catalogue pour commencer votre apprentissage !
          </Typography>
        </Paper>
      ) : (
        <Fade in={!isLoading}>
          <Grid container spacing={3}>
            {followedCourses.map((course) => (
              <Grid item xs={12} sm={6} md={4} key={course.id}>
                <CourseCard
                  course={course}
                  onToggleFollow={handleToggleFollow}
                />
              </Grid>
            ))}
          </Grid>
        </Fade>
      )}
    </Box>
  );
};

export default MyCourses;

