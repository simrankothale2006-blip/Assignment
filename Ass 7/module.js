const db = require('./db')

// 1. Get all modules
async function getAllModules() {
    const sql = "SELECT * FROM modules"
    const [rows] = await db.execute(sql)
    return rows
}

// 2. Get module by ID
async function getModuleById(moduleId) {
    const sql = "SELECT * FROM modules WHERE module_id = ?"
    const [rows] = await db.execute(sql, [moduleId])
    return rows.length > 0 ? rows[0] : null
}

// 3. Get modules by course
async function getModulesByCourse(courseId) {
    const sql = "SELECT * FROM modules WHERE course_id = ?"
    const [rows] = await db.execute(sql, [courseId])
    return rows
}

// 4. Create module
async function createModule(courseId, moduleName, description, plannedHours) {
    const sql = `INSERT INTO modules
    (course_id, module_name, description, planned_hours)
    VALUES (?, ?, ?, ?)`

    const [result] = await db.execute(sql, [
        courseId, moduleName, description, plannedHours
    ])

    return result.insertId
}

// 5. Update module
async function updateModule(moduleId, moduleName, description, plannedHours) {
    const sql = `UPDATE modules
    SET module_name = ?, description = ?, planned_hours = ?
    WHERE module_id = ?`

    const [result] = await db.execute(sql, [
        moduleName, description, plannedHours, moduleId
    ])

    return result.affectedRows
}

// 6. Update module status
async function updateModuleStatus(moduleId, status) {
    const sql = "UPDATE modules SET status = ? WHERE module_id = ?"
    const [result] = await db.execute(sql, [status, moduleId])
    return result.affectedRows
}

// 7. Delete module
async function deleteModule(moduleId) {
    const sql = "DELETE FROM modules WHERE module_id = ?"
    const [result] = await db.execute(sql, [moduleId])
    return result.affectedRows
}

module.exports = {
    getAllModules,
    getModuleById,
    getModulesByCourse,
    createModule,
    updateModule,
    updateModuleStatus,
    deleteModule
}