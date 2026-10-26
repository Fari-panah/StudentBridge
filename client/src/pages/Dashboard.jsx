import Sidebar from '../components/Sidebar'
import Profile from '../components/Profile'
import { useLocation } from 'react-router-dom'
import { Box } from '@mui/material'


const Dashboard = () => {
  const location = useLocation()
  const urlParams = new URLSearchParams(location.search)
  const tab = urlParams.get('tab') || 'profile'
  
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />

      <Box
        component="main"
        sx={{
          flex: 1,
          minWidth: 0,
          p: 4,
          bgcolor: 'background.default',
          color: 'text.primary',
        }}
      >
        {tab === 'profile' && <Profile />}

        {/* Add other dashboard pages here later */}
      </Box>
    </Box>
  )
}

export default Dashboard
