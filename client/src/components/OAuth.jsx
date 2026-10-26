import Button from '@mui/material/Button'
import { getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth'
import  app  from '../firebase'
const OAuth = () => {
  const auth = getAuth(app)
  //because we should wait for answer from google ,so is async:
  const handleGoogleClick = async() => {
    const provider = new GoogleAuthProvider()
    provider.setCustomParameters({ prompt: 'select_account' })
    try {
      const result  =await signInWithPopup(auth, provider)
      console.log(result.user.displayName)
      console.log(result.user.email)
      console.log(result.user.photoURL)
      
    } catch (error) {
      console.log('ERROR')
    console.log(error.code)
    console.log(error.message)
    console.log(error)
    }

  }
  return (
    <Button type='button' onClick={handleGoogleClick}>
      Continue with Google
    </Button>
  )
}

export default OAuth
