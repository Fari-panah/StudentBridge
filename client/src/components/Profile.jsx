import { useCurrentUser, useAuthActions } from '../stores/auth.store'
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
import { useState } from 'react'



const Profile = () => {
    const currentUser = useCurrentUser()
    const actions = useAuthActions()
      console.log('Auth actions:', actions)
      console.log('updateProfile:', actions.updateProfile)

    const [username, setUsername] = useState(currentUser.username)
    const [email, setEmail] = useState(currentUser.email)
    const [password, setPassword] = useState('')
    const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
    const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET
    const [imageFileUrl, setImageFileUrl] = useState(null)
    const [uploading, setUploading] = useState(false)
    const [uploadError, setUploadError] = useState('')

    const handleSubmit = async(e) =>{
         e.preventDefault()
         try {
          await actions.updateProfile({
      username,
      email,
      password,
      profilePicture: imageFileUrl || currentUser.profilePicture,
    })
    console.log('Profile updated successfully')
         } catch (error) {
          console.error('Profile update failed:', error)
         }
         /*await updateProfile({
          username,
          email,
          password,
          profilePicture: imageFileUrl,
         })*/

    }
    const handleImageChange = async(e) => {
        const file = e.target.files[0]
        if (file){
           await uploadImage(file)
        }

    }
    const uploadImage = async (file) => {
        const data = new FormData()

        data.append('file', file)
        data.append('upload_preset', UPLOAD_PRESET)

        try {
            setUploading(true)

            const response = await fetch(
            `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
            {
                method: 'POST',
                body: data,
            }
            )

        const result = await response.json()

        if (!response.ok) {
        throw new Error(
            result.error?.message || 'Image upload failed.'
        )
    }
            // Cloudinary returns the uploaded image URL
            setImageFileUrl(result.secure_url)

        } catch (error) {
            setUploadError(error.message)
        } finally {
            setUploading(false)
        }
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
          src={imageFileUrl || currentUser?.profilePicture}
          sx={{ width: 88, height: 88 }}
        >
          {currentUser?.username?.charAt(0).toUpperCase()}
        </Avatar>

        <Box>
          <Button
            component="label"
            size="small"
            startIcon={<PhotoCameraIcon />}
            >
             {uploading ? 'Uploading...' : 'Change photo'}
            <input
                hidden
                accept="image/*"
                type="file"
                onChange={handleImageChange}
            />
            </Button>
            {uploadError && (
            <Typography color="error" variant="body2">
                {uploadError}
            </Typography>
            )}

            {imageFileUrl && !uploading && !uploadError && (
            <Typography color="success.main" variant="body2">
                Image uploaded successfully
            </Typography>
            )}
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
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            fullWidth
            
          />

          <TextField
            label="Email address"
            type="email"
            value ={email}
            onChange={(e) => setEmail(e.target.value)}
            fullWidth
            
          />

          <TextField
            label="New password"
            type="password"
            fullWidth
            placeholder="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            helperText="Only enter a password if you want to change it."
          />

          <Box>
            <Button 
                type="submit"
                fullWidth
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
