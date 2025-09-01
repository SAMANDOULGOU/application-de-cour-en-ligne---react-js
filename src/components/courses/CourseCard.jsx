import React from 'react';
import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  Chip,
  Box,
  IconButton,
  Tooltip
} from '@mui/material';
import {
  BookmarkBorder,
  Bookmark,
  AccessTime,
  Person,
  Star
} from '@mui/icons-material';

const CourseCard = ({ course, onToggleFollow }) => {
  const getLevelColor = (level) => {
    switch (level) {
      case 'Débutant':
        return 'success';
      case 'Intermédiaire':
        return 'warning';
      case 'Avancé':
        return 'error';
      default:
        return 'default';
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Frontend':
        return '#1976d2';
      case 'Backend':
        return '#388e3c';
      case 'Design':
        return '#f57c00';
      case 'Data Science':
        return '#7b1fa2';
      default:
        return '#616161';
    }
  };

  return (
    <Card 
      sx={{ 
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: (theme) => theme.shadows[8],
        }
      }}
    >
      <CardMedia
        component="img"
        height="200"
        image={course.image}
        alt={course.title}
        sx={{ objectFit: 'cover' }}
      />
      
      <CardContent sx={{ flexGrow: 1, pb: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
          <Chip
            label={course.category}
            size="small"
            sx={{
              backgroundColor: getCategoryColor(course.category),
              color: 'white',
              fontWeight: 600
            }}
          />
          <Tooltip title={course.isFollowed ? 'Retirer des favoris' : 'Ajouter aux favoris'}>
            <IconButton
              size="small"
              onClick={() => onToggleFollow(course.id)}
              sx={{ 
                color: course.isFollowed ? 'primary.main' : 'text.secondary',
                '&:hover': {
                  backgroundColor: 'primary.main',
                  color: 'white'
                }
              }}
            >
              {course.isFollowed ? <Bookmark /> : <BookmarkBorder />}
            </IconButton>
          </Tooltip>
        </Box>

        <Typography variant="h6" component="h3" gutterBottom sx={{ fontWeight: 600 }}>
          {course.title}
        </Typography>
        
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.5 }}>
          {course.description}
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
          <Person sx={{ fontSize: 16, color: 'text.secondary' }} />
          <Typography variant="caption" color="text.secondary">
            {course.instructor}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <AccessTime sx={{ fontSize: 16, color: 'text.secondary' }} />
          <Typography variant="caption" color="text.secondary">
            {course.duration}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Chip
            label={course.level}
            size="small"
            color={getLevelColor(course.level)}
            variant="outlined"
          />
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Star sx={{ fontSize: 16, color: '#ffc107' }} />
            <Typography variant="caption" color="text.secondary">
              4.{Math.floor(Math.random() * 5) + 5}
            </Typography>
          </Box>
        </Box>
      </CardContent>

      <CardActions sx={{ p: 2, pt: 0 }}>
        <Button
          fullWidth
          variant={course.isFollowed ? "outlined" : "contained"}
          color="primary"
          sx={{ fontWeight: 600 }}
        >
          {course.isFollowed ? 'Continuer' : 'Commencer'}
        </Button>
      </CardActions>
    </Card>
  );
};

export default CourseCard;

