import express from "express";

const app = express()
const PORT = 3000

app.get('/', (request, response) => {
    response.send('Welcome to Express.js')
})

app.get('/about', (request, response) => {
    response.send('About Us')
})

app.get('/contact', (request, response) => {
    response.send('Contact US')
})

app.listen(PORT, () => {
    console.log(`Server is running at port: ${PORT}`)
})