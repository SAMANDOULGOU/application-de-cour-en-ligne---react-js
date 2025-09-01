import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Avatar,
  Grid,
  TextField,
  Button,
  Divider,
  Card,
  CardContent,
  Chip,
  List,
  ListItem,
  ListItemText,
  ListItemIcon
} from '@mui/material';
import {
  Edit,
  Email,
  CalendarToday,
  School,
  Star,
  EmojiEvents
} from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';

const Profile = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    bio: 'Passionné par l\'apprentissage en ligne et le développement web.',
    location: 'Paris, France',
    joinDate: '2024-01-15'
  });

  const handleEdit = () => {
    setIsEditing(!isEditing);
  };

  const handleSave = () => {
    // Ici on sauvegarderait les données
    setIsEditing(false);
  };

  const handleChange = (field, value) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const achievements = [
    { title: 'Premier cours terminé', icon: <School />, date: '2024-02-01' },
    { title: '5 cours complétés', icon: <Star />, date: '2024-03-15' },
    { title: 'Certification React', icon: <EmojiEvents />, date: '2024-04-10' }
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
        Mon Profil
      </Typography>

      <Grid container spacing={3}>
        {/* Informations principales */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, textAlign: 'center' }}>
            <Avatar
              src={user?.avatar}
              alt={user?.name}
              sx={{ width: 120, height: 120, mx: 'auto', mb: 2 }}
            />
            
            {isEditing ? (
              <TextField
                fullWidth
                value={profileData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                sx={{ mb: 2 }}
              />
            ) : (
              <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                {profileData.name}
              </Typography>
            )}

            {isEditing ? (
              <TextField
                fullWidth
                value={profileData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                sx={{ mb: 2 }}
              />
            ) : (
              <Typography variant="body2" color="text.secondary" gutterBottom>
                {profileData.email}
              </Typography>
            )}

            <Box sx={{ mt: 2, mb: 2 }}>
              <Chip label="Étudiant actif" color="primary" size="small" />
            </Box>

            <Button
              variant={isEditing ? "contained" : "outlined"}
              startIcon={<Edit />}
              onClick={isEditing ? handleSave : handleEdit}
              fullWidth
            >
              {isEditing ? 'Sauvegarder' : 'Modifier le profil'}
            </Button>
          </Paper>
        </Grid>

        {/* Détails du profil */}
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
              Informations personnelles
            </Typography>
            
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <Typography variant="subtitle2" gutterBottom>
                  Biographie
                </Typography>
                {isEditing ? (
                  <TextField
                    fullWidth
                    multiline
                    rows={3}
                    value={profileData.bio}
                    onChange={(e) => handleChange('bio', e.target.value)}
                  />
                ) : (
                  <Typography variant="body2" color="text.secondary">
                    {profileData.bio}
                  </Typography>
                )}
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2" gutterBottom>
                  Localisation
                </Typography>
                {isEditing ? (
                  <TextField
                    fullWidth
                    value={profileData.location}
                    onChange={(e) => handleChange('location', e.target.value)}
                  />
                ) : (
                  <Typography variant="body2" color="text.secondary">
                    {profileData.location}
                  </Typography>
                )}
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2" gutterBottom>
                  Membre depuis
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {new Date(profileData.joinDate).toLocaleDateString('fr-FR', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </Typography>
              </Grid>
            </Grid>
          </Paper>

          {/* Réalisations */}
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
              Réalisations
            </Typography>
            
            <List>
              {achievements.map((achievement, index) => (
                <React.Fragment key={index}>
                  <ListItem>
                    <ListItemIcon>
                      {achievement.icon}
                    </ListItemIcon>
                    <ListItemText
                      primary={achievement.title}
                      secondary={new Date(achievement.date).toLocaleDateString('fr-FR')}
                    />
                  </ListItem>
                  {index < achievements.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </List>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Profile;

