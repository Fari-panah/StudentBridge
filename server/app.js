import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import path from 'path'
import { fileURLToPath } from 'url'
import { error, info } from './utils/logger.js'
import { MONGODB_URI  } from './utils/config.js'
import postRouter from './routes/posts.js'
import usersRouter from './routes/users.js'
import loginRouter from './routes/login.js'

// Get the current directory in ES modules
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)


const app = express()

mongoose
.connect(MONGODB_URI)
.then(() => { info('connected to MongoDB')})
.catch((err) => { error('error connection to MongoDB:', err.message)})



app.use(express.json())
app.use(cors())
app.use('/api/posts', postRouter)
app.use('/api/users', usersRouter )
app.use('/api/login', loginRouter )

// Serve the built frontend in production
if (process.env.NODE_ENV === 'production') {
    app.use(
        express.static(
            path.join(__dirname, '../client/dist')
        )
    )

    app.get('/*splat', (req, res) => {
        res.sendFile(
            path.join(__dirname, '../client/dist/index.html')
        )
    })
}



export default app


