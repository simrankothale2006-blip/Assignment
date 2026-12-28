const express = require('express')
const dotenv = require('dotenv')

dotenv.config()

const user = require('./user')
const course = require('./course')
const modulesDb = require('./module')
const app = express()

app.use(express.json())

// USERS

app.get('/users', async (req, res) => {
    const result = await user.getAllUsers()
    res.json(result)
})

app.get('/users/:id', async (req, res) => {
    const result = await user.getUserById(req.params.id)
    res.json(result)
})

app.get('/users/email/:email', async (req, res) => {
    const result = await user.getUserByEmail(req.params.email)
    res.json(result)
})

app.post('/users', async (req, res) => {
    const { username, email, password, phone, designation, role } = req.body

    const result = await user.createUser(
        username, email, password, phone, designation, role
    )

    res.json({ userId: result })
})

app.put('/users/:id', async (req, res) => {
    const { username, phone, designation } = req.body

    const result = await user.updateUser(
        req.params.id, username, phone, designation
    )

    res.json({ affectedRows: result })
})

app.put('/users/:id/status', async (req, res) => {
    const result = await user.updateUserStatus(
        req.params.id, req.body.status
    )

    res.json({ affectedRows: result })
})

app.delete('/users/:id', async (req, res) => {
    const result = await user.deleteUser(req.params.id)
    res.json({ affectedRows: result })
})

// COURSES

app.get('/courses', async (req, res) => {
    const result = await course.getAllCourses()
    res.json(result)
})

app.get('/courses/:id', async (req, res) => {
    const result = await course.getCourseById(req.params.id)
    res.json(result)
})

app.post('/courses', async (req, res) => {
    const { courseName, description, startDate, endDate, totalPlannedHours } = req.body

    const result = await course.createCourse(
        courseName, description, startDate, endDate, totalPlannedHours
    )

    res.json({ courseId: result })
})

app.put('/courses/:id', async (req, res) => {
    const { courseName, description, startDate, endDate, totalPlannedHours } = req.body

    const result = await course.updateCourse(
        req.params.id, courseName, description,
        startDate, endDate, totalPlannedHours
    )

    res.json({ affectedRows: result })
})

app.put('/courses/:id/status', async (req, res) => {
    const result = await course.updateCourseStatus(
        req.params.id, req.body.status
    )

    res.json({ affectedRows: result })
})

app.delete('/courses/:id', async (req, res) => {
    const result = await course.deleteCourse(req.params.id)
    res.json({ affectedRows: result })
})

app.get('/courses/status/:status', async (req, res) => {
    const result = await course.getCoursesByStatus(req.params.status)
    res.json(result)
})

// MODULES

app.get('/modules', async (req, res) => {
    const result = await modulesDb.getAllModules()

    res.json(result)
})

app.get('/modules/:id', async (req, res) => {
    const result = await modulesDb.getModuleById(req.params.id)
    res.json(result)
})

app.get('/modules/course/:courseId', async (req, res) => {
    const result = await modulesDb.getModulesByCourse(req.params.courseId)
    res.json(result)
})

app.post('/modules', async (req, res) => {
    const { courseId, moduleName, description, plannedHours } = req.body

    const result = await modulesDb.createModule(
        courseId, moduleName, description, plannedHours
    )

    res.json({ moduleId: result })
})

app.put('/modules/:id', async (req, res) => {
    const { moduleName, description, plannedHours } = req.body

    const result = await modulesDb.updateModule(
        req.params.id, moduleName, description, plannedHours
    )

    res.json({ affectedRows: result })
})

app.put('/modules/:id/status', async (req, res) => {
    const result = await modulesDb.updateModuleStatus(
        req.params.id, req.body.status
    )

    res.json({ affectedRows: result })
})

app.delete('/modules/:id', async (req, res) => {
    const result = await modulesDb.deleteModule(req.params.id)
    res.json({ affectedRows: result })
})

app.listen(process.env.PORT, () => {
    console.log(`Server started at port ${process.env.PORT}`)
})