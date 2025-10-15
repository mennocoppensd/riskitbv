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
  Alert,
  Chip,
  Switch,
  FormControlLabel
} from '@mui/material'
import {
  Add,
  Edit,
  Delete,
  Visibility,
  VisibilityOff
} from '@mui/icons-material'
import axios from 'axios'

const PageManagement = () => {
  const [pages, setPages] = useState([])
  const [open, setOpen] = useState(false)
  const [editingPage, setEditingPage] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    content: '',
    metaDescription: '',
    isPublished: false,
    order: 0
  })

  useEffect(() => {
    fetchPages()
  }, [])

  const fetchPages = async () => {
    try {
      const response = await axios.get('/api/pages/admin')
      setPages(response.data)
    } catch (error) {
      setError('Fout bij het ophalen van pagina\'s')
    }
  }

  const handleOpen = (page = null) => {
    if (page) {
      setEditingPage(page)
      setFormData({
        title: page.title || '',
        slug: page.slug || '',
        content: page.content || '',
        metaDescription: page.metaDescription || '',
        isPublished: page.isPublished || false,
        order: page.order || 0
      })
    } else {
      setEditingPage(null)
      setFormData({
        title: '',
        slug: '',
        content: '',
        metaDescription: '',
        isPublished: false,
        order: 0
      })
    }
    setOpen(true)
  }

  const handleClose = () => {
    setOpen(false)
    setEditingPage(null)
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      if (editingPage) {
        await axios.put(`/api/pages/${editingPage._id}`, formData)
      } else {
        await axios.post('/api/pages', formData)
      }

      fetchPages()
      handleClose()
    } catch (error) {
      setError(error.response?.data?.message || 'Er is een fout opgetreden')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Weet je zeker dat je deze pagina wilt verwijderen?')) {
      try {
        await axios.delete(`/api/pages/${id}`)
        fetchPages()
      } catch (error) {
        setError('Fout bij het verwijderen van pagina')
      }
    }
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    })
  }

  const generateSlug = (title) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9 -]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim('-')
  }

  const handleTitleChange = (e) => {
    const title = e.target.value
    setFormData({
      ...formData,
      title,
      slug: editingPage ? formData.slug : generateSlug(title)
    })
  }

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">
          Pagina Beheer
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => handleOpen()}
        >
          Nieuwe Pagina
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Grid container spacing={3}>
        {pages.map((page) => (
          <Grid item xs={12} md={6} key={page._id}>
            <Card>
              <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
                  <Typography variant="h6" component="h2">
                    {page.title}
                  </Typography>
                  <Chip
                    icon={page.isPublished ? <Visibility /> : <VisibilityOff />}
                    label={page.isPublished ? 'Gepubliceerd' : 'Concept'}
                    color={page.isPublished ? 'success' : 'default'}
                    size="small"
                  />
                </Box>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Slug: /{page.slug}
                </Typography>
                {page.metaDescription && (
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    {page.metaDescription}
                  </Typography>
                )}
                <Typography variant="body2" sx={{ 
                  maxHeight: 100, 
                  overflow: 'hidden',
                  textOverflow: 'ellipsis'
                }}>
                  {page.content.length > 200 
                    ? `${page.content.substring(0, 200)}...` 
                    : page.content
                  }
                </Typography>
              </CardContent>
              <CardActions>
                <Button
                  size="small"
                  startIcon={<Edit />}
                  onClick={() => handleOpen(page)}
                >
                  Bewerken
                </Button>
                <Button
                  size="small"
                  color="error"
                  startIcon={<Delete />}
                  onClick={() => handleDelete(page._id)}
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
          {editingPage ? 'Pagina Bewerken' : 'Nieuwe Pagina'}
        </DialogTitle>
        <form onSubmit={handleSubmit}>
          <DialogContent>
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Titel"
                  name="title"
                  value={formData.title}
                  onChange={handleTitleChange}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Slug (URL)"
                  name="slug"
                  value={formData.slug}
                  onChange={handleChange}
                  required
                  helperText="Wordt gebruikt in de URL (bijv. over-ons)"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Meta Beschrijving"
                  name="metaDescription"
                  multiline
                  rows={2}
                  value={formData.metaDescription}
                  onChange={handleChange}
                  helperText="Voor SEO doeleinden"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Content"
                  name="content"
                  multiline
                  rows={10}
                  value={formData.content}
                  onChange={handleChange}
                  required
                  helperText="HTML is toegestaan"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Volgorde"
                  name="order"
                  type="number"
                  value={formData.order}
                  onChange={handleChange}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={formData.isPublished}
                      onChange={handleChange}
                      name="isPublished"
                    />
                  }
                  label="Gepubliceerd"
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose}>Annuleren</Button>
            <Button type="submit" variant="contained" disabled={loading}>
              {loading ? 'Bezig...' : (editingPage ? 'Bijwerken' : 'Toevoegen')}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  )
}

export default PageManagement
