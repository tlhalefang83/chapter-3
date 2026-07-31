import express from 'express'
import path, {dirname} from 'path'
import {fileURLToPath} from 'url'
import authRoutes from './routes/authRoutes.js'
import todoRoutes from './routes/todoRoutes.js'
import authMiddleware from './middleware/authMiddleware.js'

const app= express()
const PORT =process.env.PORT || 5600

//Get the file path from the url of the current module
const __filename= fileURLToPath(import.meta.url)
// Get the directory name from the file path
const __dirname= dirname(__filename)

//middleware
app.use(express.json())
//middleware serves the HTML file from /public directory
//tells express to serve all from the public folder as static assets / file 
app.use(express.static(path.join(__dirname,'../public')))

//serving up the HTML file from the pubic directory
app.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname,'public','index.html'))
})


//Routes
app.use('/auth',authRoutes)
app.use('/todos',authMiddleware,todoRoutes)

app.listen(PORT, ()=>{
    console.log(`server has start on port ${PORT}`)
})