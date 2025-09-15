import { db } from "../config/db.js";
const T = "Recipes";
export const listPublic = () =>
  db(T).select("Recipes.*","Users.username")
       .leftJoin("Users","Users.id","Recipes.id_user")
       .orderBy("Recipes.creation_date","desc");
export const listByAuthor = (id_user) => db(T).where({ id_user }).orderBy("creation_date","desc");
export const create = async ({ id_user, title, description, picture }) => {
  const [id] = await db(T).insert({ id_user, title, description, picture });
  return id;
};
