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
  CardMedia,
  CardActions,
  IconButton,
  Chip,
  Alert
} from '@mui/material'
import {
  Add,
  Edit,
  Delete,
  Person
} from '@mui/icons-material'
import axios from 'axios'

const EmployeeManagement = () => {
  const [employees, setEmployees] = useState([])
  const [open, setOpen] = useState(false)
  const [editingEmployee, setEditingEmployee] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    position: '',
    email: '',
    phone: '',
    bio: '',
    linkedin: '',
    order: 0,
    isActive: true
  })

  useEffect(() => {
    fetchEmployees()
  }, [])

  const fetchEmployees = async () => {
    try {
      const response = await axios.get('/api/employees/admin')
      setEmployees(response.data)
    } catch (error) {
      setError('Fout bij het ophalen van werknemers')
    }
  }

  const handleOpen = (employee = null) => {
    if (employee) {
      setEditingEmployee(employee)
      setFormData({
        name: employee.name || '',
        position: employee.position || '',
        email: employee.email || '',
        phone: employee.phone || '',
        bio: employee.bio || '',
        linkedin: employee.linkedin || '',
        order: employee.order || 0,
        isActive: employee.isActive !== undefined ? employee.isActive : true
      })
    } else {
      setEditingEmployee(null)
      setFormData({
        name: '',
        position: '',
        email: '',
        phone: '',
        bio: '',
        linkedin: '',
        order: 0,
        isActive: true
      })
    }
    setOpen(true)
  }

  const handleClose = () => {
    setOpen(false)
    setEditingEmployee(null)
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const formDataToSend = new FormData()
      Object.keys(formData).forEach(key => {
        formDataToSend.append(key, formData[key])
      })

      if (editingEmployee) {
        await axios.put(`/api/employees/${editingEmployee._id}`, formDataToSend, {
          headers: { 'Content-Type': 'multipart/form-data' }
        })
      } else {
        await axios.post('/api/employees', formDataToSend, {
          headers: { 'Content-Type': 'multipart/form-data' }
        })
      }

      fetchEmployees()
      handleClose()
    } catch (error) {
      setError(error.response?.data?.message || 'Er is een fout opgetreden')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Weet je zeker dat je deze werknemer wilt verwijderen?')) {
      try {
        await axios.delete(`/api/employees/${id}`)
        fetchEmployees()
      } catch (error) {
        setError('Fout bij het verwijderen van werknemer')
      }
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">
          Werknemers Beheer
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => handleOpen()}
        >
          Nieuwe Werknemer
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Grid container spacing={3}>
        {employees.map((employee) => (
          <Grid item xs={12} sm={6} md={4} key={employee._id}>
            <Card>
              <CardMedia
                component="img"
                height="200"
                image={employee.image ? `http://localhost:5000${employee.image}` : undefined}
                alt={employee.name}
                sx={{ 
                  backgroundColor: 'grey.200',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                {!employee.image && <Person sx={{ fontSize: 80, color: 'grey.400' }} />}
              </CardMedia>
              <CardContent>
                <Typography variant="h6" component="h2">
                  {employee.name}
                </Typography>
                <Typography color="text.secondary" gutterBottom>
                  {employee.position}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {employee.email}
                </Typography>
                {employee.phone && (
                  <Typography variant="body2" color="text.secondary">
                    {employee.phone}
                  </Typography>
                )}
                <Box mt={1}>
                  <Chip
                    label={employee.isActive ? 'Actief' : 'Inactief'}
                    color={employee.isActive ? 'success' : 'default'}
                    size="small"
                  />
                </Box>
              </CardContent>
              <CardActions>
                <Button
                  size="small"
                  startIcon={<Edit />}
                  onClick={() => handleOpen(employee)}
                >
                  Bewerken
                </Button>
                <Button
                  size="small"
                  color="error"
                  startIcon={<Delete />}
                  onClick={() => handleDelete(employee._id)}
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
          {editingEmployee ? 'Werknemer Bewerken' : 'Nieuwe Werknemer'}
        </DialogTitle>
        <form onSubmit={handleSubmit}>
          <DialogContent>
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Naam"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Functie"
                  name="position"
                  value={formData.position}
                  onChange={handleChange}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Telefoon"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Bio"
                  name="bio"
                  multiline
                  rows={3}
                  value={formData.bio}
                  onChange={handleChange}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="LinkedIn URL"
                  name="linkedin"
                  value={formData.linkedin}
                  onChange={handleChange}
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
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose}>Annuleren</Button>
            <Button type="submit" variant="contained" disabled={loading}>
              {loading ? 'Bezig...' : (editingEmployee ? 'Bijwerken' : 'Toevoegen')}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  )
}

export default EmployeeManagement
