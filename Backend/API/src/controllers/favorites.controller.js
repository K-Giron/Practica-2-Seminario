import * as favorites from "../dao/favorites.dao.js";
const getUserId = (req)=> req.header("X-User-Id") || req.body?.userId || req.query?.userId;

export const add = async (req,res,next)=>{
  try {
    const id_user = getUserId(req), id_recipe = req.params.recipeId;
    if (!id_user) return res.status(400).json({ message:"missing userId (X-User-Id)" });
    if (!id_recipe) return res.status(400).json({ message:"missing recipeId" });
    await favorites.add({ id_user, id_recipe });
    res.status(201).json({ ok:true });
  } catch(e){ next(e); }
};
export const list = async (req,res,next)=>{
  try {
    const id_user = getUserId(req); if (!id_user) return res.status(400).json({ message:"missing userId (X-User-Id)" });
    res.json(await favorites.listByUser(id_user));
  } catch(e){ next(e); }
};
