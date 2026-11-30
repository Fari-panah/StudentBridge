import { Router } from 'express'
import { createUser, searchUsers, updateUser } from '../controllers/users.js'

const usersRouter = Router();

usersRouter.post('/', createUser)
usersRouter.get('/', searchUsers)
usersRouter.put('/', updateUser)

export default usersRouter