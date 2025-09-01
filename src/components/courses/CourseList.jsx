import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Chip,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
  Fade,
  CircularProgress
} from '@mui/material';
import {
  Search,
  FilterList
} from '@mui/icons-material';
import CourseCard from './CourseCard';
import { coursesData, categories } from '../../data/courses';

const CourseList = () => {
  const [courses, setCourses] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('title');
  const [isLoading, setIsLoading] = useState(true);

  // Simulation du chargement des données avec useEffect
  useEffect(() => {
    const loadCourses = async () => {
      setIsLoading(true);
      // Simulation d'un appel API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Récupérer les cours suivis depuis localStorage
      const followedCourses = JSON.parse(localStorage.getItem('followedCourses') || '[]');
      const coursesWithFollowStatus = coursesData.map(course => ({
        ...course,
        isFollowed: followedCourses.includes(course.id)
      }));
      
      setCourses(coursesWithFollowStatus);
      setIsLoading(false);
    };

    loadCourses();
  }, []);

  // Filtrage et recherche avec useEffect
  useEffect(() => {
    let filtered = courses;

    // Filtrage par catégorie
    if (selectedCategory !== 'Tous') {
      filtered = filtered.filter(course => course.category === selectedCategory);
    }

    // Recherche par titre ou description
    if (searchTerm) {
      filtered = filtered.filter(course =>
        course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.instructor.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Tri
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a.title.localeCompare(b.title);
        case 'category':
          return a.category.localeCompare(b.category);
        case 'level':
          const levelOrder = { 'Débutant': 1, 'Intermédiaire': 2, 'Avancé': 3 };
          return levelOrder[a.level] - levelOrder[b.level];
        case 'duration':
          return parseInt(a.duration) - parseInt(b.duration);
        default:
          return 0;
      }
    });

    setFilteredCourses(filtered);
  }, [courses, selectedCategory, searchTerm, sortBy]);

  const handleToggleFollow = (courseId) => {
    setCourses(prevCourses => {
      const updatedCourses = prevCourses.map(course => {
        if (course.id === courseId) {
          return { ...course, isFollowed: !course.isFollowed };
        }
        return course;
      });

      // Sauvegarder dans localStorage
      const followedCourses = updatedCourses
        .filter(course => course.isFollowed)
        .map(course => course.id);
      localStorage.setItem('followedCourses', JSON.stringify(followedCourses));

      return updatedCourses;
    });
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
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
        Catalogue des Cours
      </Typography>

      {/* Filtres et recherche */}
      <Paper sx={{ p: 3, mb: 4 }}>
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              label="Rechercher un cours"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          
          <Grid item xs={12} md={4}>
            <FormControl fullWidth>
              <InputLabel>Trier par</InputLabel>
              <Select
                value={sortBy}
                label="Trier par"
                onChange={(e) => setSortBy(e.target.value)}
                startAdornment={
                  <InputAdornment position="start">
                    <FilterList />
                  </InputAdornment>
                }
              >
                <MenuItem value="title">Titre</MenuItem>
                <MenuItem value="category">Catégorie</MenuItem>
                <MenuItem value="level">Niveau</MenuItem>
                <MenuItem value="duration">Durée</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>

        {/* Filtres par catégorie */}
        <Box sx={{ mt: 3 }}>
          <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 600 }}>
            Catégories
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {categories.map((category) => (
              <Chip
                key={category}
                label={category}
                onClick={() => handleCategoryChange(category)}
                color={selectedCategory === category ? 'primary' : 'default'}
                variant={selectedCategory === category ? 'filled' : 'outlined'}
                sx={{ 
                  fontWeight: selectedCategory === category ? 600 : 400,
                  '&:hover': {
                    backgroundColor: selectedCategory === category ? 'primary.dark' : 'action.hover'
                  }
                }}
              />
            ))}
          </Box>
        </Box>
      </Paper>

      {/* Résultats */}
      <Box sx={{ mb: 2 }}>
        <Typography variant="h6" color="text.secondary">
          {filteredCourses.length} cours trouvé{filteredCourses.length > 1 ? 's' : ''}
          {selectedCategory !== 'Tous' && ` dans "${selectedCategory}"`}
          {searchTerm && ` pour "${searchTerm}"`}
        </Typography>
      </Box>

      {/* Liste des cours */}
      {filteredCourses.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h6" color="text.secondary">
            Aucun cours trouvé
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Essayez de modifier vos critères de recherche
          </Typography>
        </Paper>
      ) : (
        <Fade in={!isLoading}>
          <Grid container spacing={3}>
            {filteredCourses.map((course) => (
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

export default CourseList;

