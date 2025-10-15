import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { Box } from '@mui/material'
import PublicWebsite from './components/PublicWebsite'
import AdminPanel from './components/AdminPanel'
import Login from './components/Login'
import { AuthProvider } from './contexts/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  return (
    <AuthProvider>
      <Box sx={{ minHeight: '100vh' }}>
        <Routes>
          <Route path="/admin/login" element={<Login />} />
          <Route path="/admin/*" element={
            <ProtectedRoute>
              <AdminPanel />
            </ProtectedRoute>
          } />
          <Route path="/*" element={<PublicWebsite />} />
        </Routes>
      </Box>
    </AuthProvider>
  )
}

export default App