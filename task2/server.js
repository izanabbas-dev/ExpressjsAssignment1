import express from "express";
import { students, teachers, courses } from "./data.mjs"

const app = express()
const PORT = 3000

app.get('/', (request, response) => {
    response.send('Welcome to the Student Portal')
})

// List of Students
app.get('/students', (request, response) => {
    return response.json(students)
})

// List of Teachers
app.get('/teachers', (request, response) => {
    return response.json(teachers)
})

// Available Courses
app.get('/courses', (request, response) => {
    return response.json(courses)
})

app.listen(PORT, () => {
    console.log(`Server is running at port: ${PORT}`)
})