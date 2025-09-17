// saveRecipe/index.js
const mysql = require('mysql2/promise');

module.exports = async function (context, req) {
  context.log("saveRecipe invoked");

  const { username, title, description, picture } = req.body || {};

  if (!username || !title || !description) {
    context.res = { status: 400, body: { error: "username, title, description required" } };
    return;
  }

  try {
    const conn = await mysql.createConnection(process.env.MYSQL_CONN_STRING);

    // obtener id_user
    const [userRows] = await conn.execute(
      "SELECT id FROM Users WHERE username=?",
      [username]
    );

    if (userRows.length === 0) {
      context.res = { status: 404, body: { error: "User not found" } };
      await conn.end();
      return;
    }

    const userId = userRows[0].id;

    // insertar receta
    const [result] = await conn.execute(
      "INSERT INTO Recipes (title, description, picture, id_user) VALUES (?, ?, ?, ?)",
      [title, description, picture || null, userId]
    );

    await conn.end();

    context.res = {
      status: 200,
      body: { recipeId: result.insertId, message: "Recipe saved" }
    };
  } catch (err) {
    context.log.error(err);
    context.res = { status: 500, body: { error: err.message } };
  }
};
