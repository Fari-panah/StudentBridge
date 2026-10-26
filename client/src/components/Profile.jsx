
import { useCurrentUser } from '../stores/auth.store'
import {
Avatar,
Box,
Button,
Divider,
Paper,
Stack,
TextField,
Typography,
} from '@mui/material'
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera'



const Profile = () => {
    const currentUser = useCurrentUser()
    const handleSubmit = (e) =>{
         e.preventDefault()

    }
  return (
    <Box sx={{ maxWidth: 700, mx: 'auto' }}>
    <Typography variant="h4" fontWeight={700} gutterBottom>
        My Profile
    </Typography>


    <Paper
        elevation={0}
        sx={{
        p: { xs: 2, sm: 4 },
        border: 1,
        borderColor: 'divider',
        borderRadius: 3,
        bgcolor: 'background.paper',
        }}
    >
    <Stack spacing={3}>
      <Stack direction="row" spacing={2} alignItems="center">
        <Avatar
          src={currentUser?.profilePicture || undefined}
          sx={{ width: 88, height: 88 }}
        >
          {currentUser?.username?.charAt(0).toUpperCase()}
        </Avatar>

        <Box>
          <Button
            size="small"
            startIcon={<PhotoCameraIcon />}
            sx={{ mt: 0.5 }}
          >
            Change photo
          </Button>
        </Box>
      </Stack>

      <Divider />

      <Box component="form" onSubmit={handleSubmit}>
        <Stack spacing={2.5}>
          <Typography variant="h6" fontWeight={600}>
            Personal information
          </Typography>

          <TextField
            label="Username"
            value={currentUser.username}
            onChange={e => e.target.value}
            fullWidth
            
          />

          <TextField
            label="Email address"
            type="email"
            value ={currentUser.email}
            onChange={e => e.target.value}
            fullWidth
            
          />

          <TextField
            label="New password"
            type="password"
            fullWidth
            placeholder="password"
            helperText="Only enter a password if you want to change it."
          />

          <Box>
            <Button  fullWidth
                variant="contained"
                sx={{
                mt: 3,
                py: 1.4,
                background:
                    'linear-gradient(90deg,#673ab7,#d94692)',
                fontWeight: 700,
                '&:hover': {
                    background:
                    'linear-gradient(90deg,#512da8,#c2185b)',
                },
                }}>
              update
            </Button>
          </Box>
        </Stack>
      </Box>

      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={1.5}
      >
        <Button
          variant="outlined"
          color="error"
          
        >
          Delete account
        </Button>

        <Button
          variant="outlined"
          color="inherit"
        >
          Log out
        </Button>
      </Stack>
    </Stack>
  </Paper>
</Box>

)
}

export default Profile
