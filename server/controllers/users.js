import User from '../models/user.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

export const createUser = async(req, res) => {
    try {
        const { username, email, password } = req.body
        if(!username || !password || !email) 
            return res.status(400).json({'message': 'username, email and password are required!'})
        if (password.length < 8) {
            return res.status(400).json({
            error: 'password must be at least 8 characters'
        })
        }
        const strongPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/

        if (!strongPassword.test(password)) {
            return res.status(400).json({
            error:
            'password must contain uppercase, lowercase and a number'
            })}

        if (username.includes(' ')) {
            return res.status(400).json({
            error: 'username cannot contain spaces'
            })
        }
        const existingUser = await User.findOne({email})
        if (existingUser) {
            return res.status(400).json({
                message: "User already exist!"
            })
        }

            const saltRounds = 10
            const passwordHash = await bcrypt.hash(password, saltRounds)
            
            const user = new User({
                username,
                email,
                passwordHash,
            })

            const savedUser = await user.save()

            res.status(201).json(savedUser)
        
    } catch (error) {
        console.error(error)
        res.status(500).json({
        message: 'Failed to create user'})
    
    }

}
export const searchUsers = async (req, res) => {
    const users = await User.find({})
    res.json(users)
}
//get token, because authentication the user:
const getTokenFrom = request => {
  const authorization = request.get('authorization')
  if (authorization && authorization.startsWith('Bearer ')) {
    return authorization.replace('Bearer ', '')
  }
  return null
}
export const updateUser = async (req, res) => {
  try {
    const token = getTokenFrom(req)

    if (!token) {
      return res.status(401).json({ error: 'token missing' })
    }

    const decodedToken = jwt.verify(token, process.env.SECRET)

    if (!decodedToken.id) {
      return res.status(401).json({ error: 'token invalid' })
    }

    const foundUser = await User.findById(decodedToken.id)

    if (!foundUser) {
      return res.status(404).json({ error: 'user not found' })
    }

    const { username, email, profilePicture, password } = req.body

    if (profilePicture !== undefined) {
        foundUser.profilePicture = profilePicture
        }

    if (username !== undefined) {
      if (!username.trim() || username.includes(' ')) {
        return res.status(400).json({
          error: 'invalid username',
        })
      }

      foundUser.username = username
    }

    if (email !== undefined) {
      if (!email.trim()) {
        return res.status(400).json({
          error: 'email cannot be empty',
        })
      }

      foundUser.email = email
    }

    if (profilePicture !== undefined) {
      foundUser.profilePicture = profilePicture
    }

    if (password) {
      if (password.length < 8) {
        return res.status(400).json({
          error: 'password must be at least 8 characters',
        })
      }

      const strongPassword =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/

      if (!strongPassword.test(password)) {
        return res.status(400).json({
          error: 'password must contain uppercase, lowercase and a number',
        })
      }

      foundUser.passwordHash = await bcrypt.hash(password, 10)
    }

    const savedUser = await foundUser.save()

    res.json({
      id: savedUser._id,
      username: savedUser.username,
      email: savedUser.email,
      profilePicture: savedUser.profilePicture,
    })
  } catch (error) {
    res.status(500).json({ error: 'failed to update user' })
  }
}