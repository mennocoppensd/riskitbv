import React, { useState, useEffect } from 'react'
import {
  Grid,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  Button
} from '@mui/material'
import {
  People,
  Article,
  Settings,
  TrendingUp
} from '@mui/icons-material'
import axios from 'axios'

const DashboardView = () => {
  const [stats, setStats] = useState({
    employees: 0,
    pages: 0,
    content: 0
  })

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const [employeesRes, pagesRes, contentRes] = await Promise.all([
        axios.get('/api/employees/admin'),
        axios.get('/api/pages/admin'),
        axios.get('/api/content')
      ])

      setStats({
        employees: employeesRes.data.length,
        pages: pagesRes.data.length,
        content: Object.keys(contentRes.data).length
      })
    } catch (error) {
      console.error('Error fetching stats:', error)
    }
  }

  const StatCard = ({ title, value, icon, color }) => (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Box>
            <Typography color="textSecondary" gutterBottom variant="h6">
              {title}
            </Typography>
            <Typography variant="h4" component="h2">
              {value}
            </Typography>
          </Box>
          <Box
            sx={{
              backgroundColor: color,
              borderRadius: '50%',
              p: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            {icon}
          </Box>
        </Box>
      </CardContent>
    </Card>
  )

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Welkom bij het RISKIT BV Content Management System
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard
            title="Werknemers"
            value={stats.employees}
            icon={<People sx={{ color: 'white' }} />}
            color="primary.main"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard
            title="Pagina's"
            value={stats.pages}
            icon={<Article sx={{ color: 'white' }} />}
            color="secondary.main"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard
            title="Content Items"
            value={stats.content}
            icon={<Settings sx={{ color: 'white' }} />}
            color="success.main"
          />
        </Grid>

        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Snelle Acties
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <Button variant="contained" href="/admin/employees">
                Werknemer Toevoegen
              </Button>
              <Button variant="contained" href="/admin/pages">
                Nieuwe Pagina
              </Button>
              <Button variant="contained" href="/admin/content">
                Content Bewerken
              </Button>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Systeem Informatie
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Dit CMS systeem is speciaal ontwikkeld voor RISKIT BV om alle content 
              en werknemers informatie centraal te beheren. Gebruik het menu aan de 
              linkerkant om door de verschillende secties te navigeren.
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  )
}

export default DashboardView
