import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Switch,
  FormControlLabel,
  Divider,
  Button,
  TextField,
  Alert,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Card,
  CardContent,
  CardActions
} from '@mui/material';
import {
  Notifications,
  Security,
  Palette,
  Language,
  Delete,
  Save
} from '@mui/icons-material';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';

const Settings = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const { logout } = useAuth();
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: false,
    courseReminders: true,
    marketingEmails: false,
    autoPlay: true,
    language: 'fr',
    quality: 'hd'
  });
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSettingChange = (setting) => {
    setSettings(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }));
  };

  const handleSave = () => {
    // Sauvegarder les paramètres
    localStorage.setItem('userSettings', JSON.stringify(settings));
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleDeleteAccount = () => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer votre compte ? Cette action est irréversible.')) {
      // Logique de suppression du compte
      logout();
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
        Paramètres
      </Typography>

      {showSuccess && (
        <Alert severity="success" sx={{ mb: 3 }}>
          Paramètres sauvegardés avec succès !
        </Alert>
      )}

      <Grid container spacing={3}>
        {/* Apparence */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Palette sx={{ mr: 1 }} />
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Apparence
              </Typography>
            </Box>
            
            <List>
              <ListItem>
                <ListItemText
                  primary="Mode sombre"
                  secondary="Basculer entre le thème clair et sombre"
                />
                <ListItemSecondaryAction>
                  <Switch
                    checked={isDarkMode}
                    onChange={toggleTheme}
                    color="primary"
                  />
                </ListItemSecondaryAction>
              </ListItem>
              
              <ListItem>
                <ListItemText
                  primary="Lecture automatique"
                  secondary="Lancer automatiquement les vidéos"
                />
                <ListItemSecondaryAction>
                  <Switch
                    checked={settings.autoPlay}
                    onChange={() => handleSettingChange('autoPlay')}
                    color="primary"
                  />
                </ListItemSecondaryAction>
              </ListItem>
            </List>
          </Paper>
        </Grid>

        {/* Notifications */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Notifications sx={{ mr: 1 }} />
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Notifications
              </Typography>
            </Box>
            
            <List>
              <ListItem>
                <ListItemText
                  primary="Notifications par email"
                  secondary="Recevoir des emails de notification"
                />
                <ListItemSecondaryAction>
                  <Switch
                    checked={settings.emailNotifications}
                    onChange={() => handleSettingChange('emailNotifications')}
                    color="primary"
                  />
                </ListItemSecondaryAction>
              </ListItem>
              
              <ListItem>
                <ListItemText
                  primary="Rappels de cours"
                  secondary="Être notifié des nouveaux cours"
                />
                <ListItemSecondaryAction>
                  <Switch
                    checked={settings.courseReminders}
                    onChange={() => handleSettingChange('courseReminders')}
                    color="primary"
                  />
                </ListItemSecondaryAction>
              </ListItem>
              
              <ListItem>
                <ListItemText
                  primary="Emails marketing"
                  secondary="Recevoir des offres promotionnelles"
                />
                <ListItemSecondaryAction>
                  <Switch
                    checked={settings.marketingEmails}
                    onChange={() => handleSettingChange('marketingEmails')}
                    color="primary"
                  />
                </ListItemSecondaryAction>
              </ListItem>
            </List>
          </Paper>
        </Grid>

        {/* Sécurité */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Security sx={{ mr: 1 }} />
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Sécurité
              </Typography>
            </Box>
            
            <Box sx={{ mb: 2 }}>
              <TextField
                fullWidth
                label="Mot de passe actuel"
                type="password"
                margin="normal"
                size="small"
              />
              <TextField
                fullWidth
                label="Nouveau mot de passe"
                type="password"
                margin="normal"
                size="small"
              />
              <TextField
                fullWidth
                label="Confirmer le nouveau mot de passe"
                type="password"
                margin="normal"
                size="small"
              />
            </Box>
            
            <Button variant="outlined" size="small">
              Changer le mot de passe
            </Button>
          </Paper>
        </Grid>

        {/* Langue */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Language sx={{ mr: 1 }} />
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Langue et région
              </Typography>
            </Box>
            
            <TextField
              select
              fullWidth
              label="Langue"
              value={settings.language}
              onChange={(e) => setSettings(prev => ({ ...prev, language: e.target.value }))}
              SelectProps={{
                native: true,
              }}
              size="small"
            >
              <option value="fr">Français</option>
              <option value="en">English</option>
              <option value="es">Español</option>
            </TextField>
          </Paper>
        </Grid>

        {/* Actions */}
        <Grid item xs={12}>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'space-between', flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              startIcon={<Save />}
              onClick={handleSave}
            >
              Sauvegarder les paramètres
            </Button>
            
            <Button
              variant="outlined"
              color="error"
              startIcon={<Delete />}
              onClick={handleDeleteAccount}
            >
              Supprimer le compte
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Settings;

