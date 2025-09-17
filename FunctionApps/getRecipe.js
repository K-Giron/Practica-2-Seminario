// getRecipe/index.js
const mysql = require('mysql2/promise');

module.exports = async function (context, req) {
    const id = req.params.id || req.query.id;
    if (!id) {
        context.res = { status: 400, body: { error: "id is required" } };
        return;
    }

    try {
        const conn = await mysql.createConnection(process.env.MYSQL_CONN_STRING);

        const [rows] = await conn.execute(
            `SELECT r.id, r.title, r.description, r.picture, r.creation_date,
                    u.username, u.profile_img
             FROM Recipes r JOIN Users u ON r.id_user = u.id
             WHERE r.id = ?`, [id]
        );

        await conn.end();

        if (rows.length === 0) {
            context.res = { status: 404, body: { error: "Recipe not found" } };
            return;
        }

        context.res = { status: 200, body: rows[0] };
    } catch (err) {
        context.log.error(err);
        context.res = { status: 500, body: { error: err.message } };
    }
};
