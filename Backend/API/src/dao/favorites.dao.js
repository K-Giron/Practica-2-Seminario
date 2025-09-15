import { db } from "../config/db.js";
const T = "FavoriteRecipes";
export const add = async ({ id_user, id_recipe }) => {
  try { const [id] = await db(T).insert({ id_user, id_recipe }); return id; }
  catch (e) { if (e?.code==="ER_DUP_ENTRY") return null; throw e; }
};
export const listByUser = (id_user) =>
  db(T).select("Recipes.*")
       .join("Recipes","Recipes.id",`${T}.id_recipe`)
       .where({ [`${T}.id_user`]: id_user })
       .orderBy("Recipes.creation_date","desc");
