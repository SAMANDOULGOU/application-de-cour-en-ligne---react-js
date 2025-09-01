import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  LinearProgress,
  Chip,
  Avatar,
  Paper,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Divider
} from '@mui/material';
import {
  School,
  BookmarkBorder,
  TrendingUp,
  AccessTime
} from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import { coursesData } from '../data/courses';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalCourses: 0,
    followedCourses: 0,
    completedCourses: 0,
    hoursLearned: 0
  });
  const [recentCourses, setRecentCourses] = useState([]);

  useEffect(() => {
    // Récupérer les statistiques depuis localStorage
    const followedCourses = JSON.parse(localStorage.getItem('followedCourses') || '[]');
    const completedCourses = JSON.parse(localStorage.getItem('completedCourses') || '[]');
    
    setStats({
      totalCourses: coursesData.length,
      followedCourses: followedCourses.length,
      completedCourses: completedCourses.length,
      hoursLearned: completedCourses.length * 8 // Simulation
    });

    // Récupérer les cours récents
    const recent = coursesData
      .filter(course => followedCourses.includes(course.id))
      .slice(0, 5);
    setRecentCourses(recent);
  }, []);

  const StatCard = ({ title, value, icon, color, subtitle }) => (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Avatar sx={{ bgcolor: color, mr: 2 }}>
            {icon}
          </Avatar>
          <Box>
            <Typography variant="h4" component="div" sx={{ fontWeight: 600 }}>
              {value}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {title}
            </Typography>
          </Box>
        </Box>
        {subtitle && (
          <Typography variant="caption" color="text.secondary">
            {subtitle}
          </Typography>
        )}
      </CardContent>
    </Card>
  );

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 600 }}>
        Tableau de bord
      </Typography>
      
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        Bonjour {user?.name} ! Voici un aperçu de votre progression.
      </Typography>

      {/* Statistiques */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Cours disponibles"
            value={stats.totalCourses}
            icon={<School />}
            color="primary.main"
            subtitle="Dans le catalogue"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Cours suivis"
            value={stats.followedCourses}
            icon={<BookmarkBorder />}
            color="secondary.main"
            subtitle="En cours d'apprentissage"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Cours terminés"
            value={stats.completedCourses}
            icon={<TrendingUp />}
            color="success.main"
            subtitle="Certificats obtenus"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Heures d'apprentissage"
            value={stats.hoursLearned}
            icon={<AccessTime />}
            color="warning.main"
            subtitle="Temps total investi"
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Progression */}
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
              Votre progression
            </Typography>
            
            <Box sx={{ mb: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2">Progression globale</Typography>
                <Typography variant="body2" color="text.secondary">
                  {stats.followedCourses > 0 ? Math.round((stats.completedCourses / stats.followedCourses) * 100) : 0}%
                </Typography>
              </Box>
              <LinearProgress 
                variant="determinate" 
                value={stats.followedCourses > 0 ? (stats.completedCourses / stats.followedCourses) * 100 : 0}
                sx={{ height: 8, borderRadius: 4 }}
              />
            </Box>

            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <Chip 
                label={`${stats.followedCourses} cours en cours`} 
                color="primary" 
                variant="outlined" 
              />
              <Chip 
                label={`${stats.completedCourses} cours terminés`} 
                color="success" 
                variant="outlined" 
              />
              <Chip 
                label={`${stats.hoursLearned}h d'apprentissage`} 
                color="warning" 
                variant="outlined" 
              />
            </Box>
          </Paper>
        </Grid>

        {/* Cours récents */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
              Cours récents
            </Typography>
            
            {recentCourses.length === 0 ? (
              <Typography variant="body2" color="text.secondary">
                Aucun cours suivi pour le moment.
                Explorez notre catalogue pour commencer !
              </Typography>
            ) : (
              <List>
                {recentCourses.map((course, index) => (
                  <React.Fragment key={course.id}>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemAvatar>
                        <Avatar src={course.image} alt={course.title} />
                      </ListItemAvatar>
                      <ListItemText
                        primary={course.title}
                        secondary={course.instructor}
                        primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }}
                        secondaryTypographyProps={{ variant: 'caption' }}
                      />
                    </ListItem>
                    {index < recentCourses.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;

