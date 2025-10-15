import React, { useState, useEffect } from 'react'
import {
  Box,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Grid,
  Card,
  CardContent,
  CardActions,
  IconButton,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from '@mui/material'
import {
  Add,
  Edit,
  Delete,
  Save
} from '@mui/icons-material'
import axios from 'axios'

const ContentManagement = () => {
  const [content, setContent] = useState({})
  const [open, setOpen] = useState(false)
  const [editingContent, setEditingContent] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    key: '',
    title: '',
    content: '',
    type: 'text'
  })

  useEffect(() => {
    fetchContent()
  }, [])

  const fetchContent = async () => {
    try {
      const response = await axios.get('/api/content')
      setContent(response.data)
    } catch (error) {
      setError('Fout bij het ophalen van content')
    }
  }

  const handleOpen = (contentItem = null) => {
    if (contentItem) {
      setEditingContent(contentItem)
      setFormData({
        key: contentItem.key,
        title: contentItem.title,
        content: contentItem.content,
        type: contentItem.type
      })
    } else {
      setEditingContent(null)
      setFormData({
        key: '',
        title: '',
        content: '',
        type: 'text'
      })
    }
    setOpen(true)
  }

  const handleClose = () => {
    setOpen(false)
    setEditingContent(null)
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      if (editingContent) {
        await axios.put(`/api/content/${editingContent._id}`, formData)
      } else {
        await axios.post('/api/content', formData)
      }

      fetchContent()
      handleClose()
    } catch (error) {
      setError(error.response?.data?.message || 'Er is een fout opgetreden')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Weet je zeker dat je deze content wilt verwijderen?')) {
      try {
        await axios.delete(`/api/content/${id}`)
        fetchContent()
      } catch (error) {
        setError('Fout bij het verwijderen van content')
      }
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const contentItems = Object.values(content)

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">
          Content Beheer
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => handleOpen()}
        >
          Nieuwe Content
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Grid container spacing={3}>
        {contentItems.map((item) => (
          <Grid item xs={12} md={6} key={item._id}>
            <Card>
              <CardContent>
                <Typography variant="h6" component="h2" gutterBottom>
                  {item.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Key: {item.key}
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Type: {item.type}
                </Typography>
                <Typography variant="body2" sx={{ 
                  maxHeight: 100, 
                  overflow: 'hidden',
                  textOverflow: 'ellipsis'
                }}>
                  {item.content.length > 200 
                    ? `${item.content.substring(0, 200)}...` 
                    : item.content
                  }
                </Typography>
              </CardContent>
              <CardActions>
                <Button
                  size="small"
                  startIcon={<Edit />}
                  onClick={() => handleOpen(item)}
                >
                  Bewerken
                </Button>
                <Button
                  size="small"
                  color="error"
                  startIcon={<Delete />}
                  onClick={() => handleDelete(item._id)}
                >
                  Verwijderen
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
        <DialogTitle>
          {editingContent ? 'Content Bewerken' : 'Nieuwe Content'}
        </DialogTitle>
        <form onSubmit={handleSubmit}>
          <DialogContent>
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Key (uniek identificatie)"
                  name="key"
                  value={formData.key}
                  onChange={handleChange}
                  required
                  disabled={!!editingContent}
                  helperText="Gebruik underscores voor spaties (bijv. home_title)"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth>
                  <InputLabel>Type</InputLabel>
                  <Select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    label="Type"
                  >
                    <MenuItem value="text">Tekst</MenuItem>
                    <MenuItem value="html">HTML</MenuItem>
                    <MenuItem value="contact">Contact</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Titel"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Content"
                  name="content"
                  multiline
                  rows={8}
                  value={formData.content}
                  onChange={handleChange}
                  required
                  helperText={formData.type === 'html' ? 'HTML code is toegestaan' : 'Gewone tekst'}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose}>Annuleren</Button>
            <Button type="submit" variant="contained" disabled={loading}>
              {loading ? 'Bezig...' : (editingContent ? 'Bijwerken' : 'Toevoegen')}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  )
}

export default ContentManagement
