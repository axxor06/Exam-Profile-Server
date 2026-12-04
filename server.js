require('dotenv').config()
const express = require('express')
const cors = require('cors')
const router = require('./routes/profileRoutes')
const errorMiddleware = require('./middleware/errorMiddleware')
require('./config/db')()
// create server using express
const profileServer = express()

//cors
profileServer.use(cors())

//json
profileServer.use(express.json())

// use router to get the requests
profileServer.use(router)

// to het image from server
profileServer.use('/uploads', express.static('./uploads'))

// error from middleware
profileServer.use(errorMiddleware)

// port from ,env
const PORT = process.env.PORT

profileServer.listen(PORT, () => {
    console.log(`profile server started running at port:${PORT}`)
})