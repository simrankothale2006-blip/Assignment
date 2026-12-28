const db = require('./db')

// 1. Get all users
async function getAllUsers() {
    const sql = "SELECT * FROM users"
    const [rows] = await db.execute(sql)
    return rows
}

// 2. Get user by ID
async function getUserById(userId) {
    const sql = "SELECT * FROM users WHERE user_id = ?"
    const [rows] = await db.execute(sql, [userId])
    return rows.length > 0 ? rows[0] : null
}

// 3. Get user by Email
async function getUserByEmail(email) {
    const sql = "SELECT * FROM users WHERE email = ?"
    const [rows] = await db.execute(sql, [email])
    return rows.length > 0 ? rows[0] : null
}

// 4. Create new user
async function createUser(username, email, password, phone, designation, role) {
    const sql = `INSERT INTO users
    (username, email, password, phone, designation, role)
    VALUES (?, ?, ?, ?, ?, ?)`

    const [result] = await db.execute(sql, [
        username, email, password, phone, designation, role
    ])

    return result.insertId
}

// 5. Update user
async function updateUser(userId, username, phone, designation) {
    const sql = `UPDATE users
    SET username = ?, phone = ?, designation = ?
    WHERE user_id = ?`

    const [result] = await db.execute(sql, [
        username, phone, designation, userId
    ])

    return result.affectedRows
}

// 6. Update user status
async function updateUserStatus(userId, status) {
    const sql = "UPDATE users SET status = ? WHERE user_id = ?"
    const [result] = await db.execute(sql, [status, userId])
    return result.affectedRows
}

// 7. Delete user
async function deleteUser(userId) {
    const sql = "DELETE FROM users WHERE user_id = ?"
    const [result] = await db.execute(sql, [userId])
    return result.affectedRows
}

module.exports = {
    getAllUsers,
    getUserById,
    getUserByEmail,
    createUser,
    updateUser,
    updateUserStatus,
    deleteUser
}