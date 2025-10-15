import React, { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
  Drawer,
  List,
  ListItem,
  ListItemText,
  IconButton,
  useTheme,
  useMediaQuery,
  Menu,
  MenuItem
} from '@mui/material'
import {
  Menu as MenuIcon,
  Business,
  ExpandMore
} from '@mui/icons-material'
import axios from 'axios'
import HomePage from './public/HomePage'
import AboutPage from './public/AboutPage'
import ServicesPage from './public/ServicesPage'
import ContactPage from './public/ContactPage'
import DynamicPage from './public/DynamicPage'

const PublicWebsite = () => {
  const [pages, setPages] = useState([])
  const [content, setContent] = useState({})
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [aboutMenuAnchor, setAboutMenuAnchor] = useState(null)
  const [servicesMenuAnchor, setServicesMenuAnchor] = useState(null)
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [pagesRes, contentRes] = await Promise.all([
        axios.get('/api/pages'),
        axios.get('/api/content')
      ])
      setPages(pagesRes.data)
      setContent(contentRes.data)
    } catch (error) {
      console.error('Error fetching data:', error)
    }
  }

  const handleAboutMenuOpen = (event) => {
    setAboutMenuAnchor(event.currentTarget)
  }

  const handleAboutMenuClose = () => {
    setAboutMenuAnchor(null)
  }

  const handleServicesMenuOpen = (event) => {
    setServicesMenuAnchor(event.currentTarget)
  }

  const handleServicesMenuClose = () => {
    setServicesMenuAnchor(null)
  }

  const navigationItems = [
    { text: 'Home', path: '/' },
    { text: 'About Us', hasSubmenu: true },
    { text: 'Services', hasSubmenu: true },
    { text: 'Careers', path: '/careers' },
    { text: 'Contact', path: '/contact' }
  ]

  const aboutSubmenuItems = [
    { text: 'Company Overview', path: '/about-us#overview' },
    { text: 'Mission & Values', path: '/about-us#mission' },
    { text: 'Team', path: '/about-us#team' }
  ]

  const servicesSubmenuItems = [
    { text: 'ICT Consulting', path: '/services#ict' },
    { text: 'MarCom Consulting', path: '/services#marcom' }
  ]

  const drawer = (
    <Box sx={{ width: 250 }}>
      <Toolbar>
        <Typography variant="h6" noWrap component="div">
          Eleanor Consulting
        </Typography>
      </Toolbar>
      <List>
        {navigationItems.map((item) => (
          <React.Fragment key={item.text}>
            {item.hasSubmenu ? (
              <>
                <ListItem>
                  <ListItemText primary={item.text} />
                </ListItem>
                {item.text === 'About Us' && aboutSubmenuItems.map((subItem) => (
                  <ListItem
                    key={subItem.text}
                    button
                    component="a"
                    href={subItem.path}
                    onClick={() => setDrawerOpen(false)}
                    sx={{ pl: 4 }}
                  >
                    <ListItemText primary={subItem.text} />
                  </ListItem>
                ))}
                {item.text === 'Services' && servicesSubmenuItems.map((subItem) => (
                  <ListItem
                    key={subItem.text}
                    button
                    component="a"
                    href={subItem.path}
                    onClick={() => setDrawerOpen(false)}
                    sx={{ pl: 4 }}
                  >
                    <ListItemText primary={subItem.text} />
                  </ListItem>
                ))}
              </>
            ) : (
              <ListItem
                button
                component="a"
                href={item.path}
                onClick={() => setDrawerOpen(false)}
              >
                <ListItemText primary={item.text} />
              </ListItem>
            )}
          </React.Fragment>
        ))}
      </List>
    </Box>
  )

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppBar 
        position="static" 
        elevation={0}
        sx={{
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid',
          borderColor: 'grey.200',
          color: 'text.primary',
        }}
      >
        <Toolbar sx={{ py: 1 }}>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={() => setDrawerOpen(!drawerOpen)}
            sx={{ 
              mr: 2, 
              display: { md: 'none' },
              color: 'text.primary',
            }}
          >
            <MenuIcon />
          </IconButton>
          <Box sx={{ display: 'flex', alignItems: 'center', mr: 3 }}>
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: 2,
                backgroundColor: 'primary.main',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mr: 2,
                fontWeight: 'bold',
                fontSize: '1.25rem',
              }}
            >
              E
            </Box>
            <Typography 
              variant="h6" 
              component="div" 
              sx={{ 
                flexGrow: 1,
                fontWeight: 700,
                color: 'text.primary',
                fontSize: '1.5rem',
              }}
            >
              Eleanor Consulting
            </Typography>
          </Box>
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1 }}>
            {navigationItems.map((item) => (
              <React.Fragment key={item.text}>
                {item.hasSubmenu ? (
                  <>
                    <Button
                      color="inherit"
                      onClick={item.text === 'About Us' ? handleAboutMenuOpen : handleServicesMenuOpen}
                      endIcon={<ExpandMore />}
                      sx={{ 
                        textTransform: 'none',
                        color: 'text.primary',
                        fontWeight: 500,
                        px: 2,
                        py: 1,
                        borderRadius: 2,
                        '&:hover': {
                          backgroundColor: 'grey.100',
                        }
                      }}
                    >
                      {item.text}
                    </Button>
                    <Menu
                      anchorEl={item.text === 'About Us' ? aboutMenuAnchor : servicesMenuAnchor}
                      open={Boolean(item.text === 'About Us' ? aboutMenuAnchor : servicesMenuAnchor)}
                      onClose={item.text === 'About Us' ? handleAboutMenuClose : handleServicesMenuClose}
                      anchorOrigin={{
                        vertical: 'bottom',
                        horizontal: 'left',
                      }}
                      transformOrigin={{
                        vertical: 'top',
                        horizontal: 'left',
                      }}
                    >
                      {(item.text === 'About Us' ? aboutSubmenuItems : servicesSubmenuItems).map((subItem) => (
                        <MenuItem
                          key={subItem.text}
                          onClick={() => {
                            window.location.href = subItem.path
                            item.text === 'About Us' ? handleAboutMenuClose() : handleServicesMenuClose()
                          }}
                        >
                          {subItem.text}
                        </MenuItem>
                      ))}
                    </Menu>
                  </>
                ) : (
                  <Button
                    color="inherit"
                    component="a"
                    href={item.path}
                    sx={{ 
                      textTransform: 'none',
                      color: 'text.primary',
                      fontWeight: 500,
                      px: 2,
                      py: 1,
                      borderRadius: 2,
                      '&:hover': {
                        backgroundColor: 'grey.100',
                      }
                    }}
                  >
                    {item.text}
                  </Button>
                )}
              </React.Fragment>
            ))}
          </Box>
        </Toolbar>
      </AppBar>

      <Box
        component="nav"
        sx={{ width: { md: 250 }, flexShrink: { md: 0 } }}
      >
        <Drawer
          variant="temporary"
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 250 },
          }}
        >
          {drawer}
        </Drawer>
      </Box>

      <Box component="main" sx={{ flexGrow: 1 }}>
        <Routes>
          <Route path="/" element={<HomePage content={content} />} />
          <Route path="/about-us" element={<AboutPage content={content} />} />
          <Route path="/services" element={<ServicesPage content={content} />} />
          <Route path="/contact" element={<ContactPage content={content} />} />
          {pages.map((page) => (
            <Route
              key={page._id}
              path={`/${page.slug}`}
              element={<DynamicPage page={page} />}
            />
          ))}
        </Routes>
      </Box>

      <Box
        component="footer"
        sx={{
          py: 3,
          px: 2,
          mt: 'auto',
          backgroundColor: theme.palette.grey[100]
        }}
      >
        <Container maxWidth="sm">
          <Typography variant="body2" color="text.secondary" align="center">
            © {new Date().getFullYear()} RISKIT BV. Alle rechten voorbehouden.
          </Typography>
        </Container>
      </Box>
    </Box>
  )
}

export default PublicWebsite
