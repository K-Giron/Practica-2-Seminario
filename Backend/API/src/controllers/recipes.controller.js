import * as recipes from "../dao/recipes.dao.js";
const getUserId = (req)=> req.header("X-User-Id") || req.body?.userId || req.query?.userId;

export const list = async (_req,res,next)=>{ try { res.json(await recipes.listPublic()); } catch(e){ next(e); } };
export const create = async (req,res,next)=>{
  try {
    const id_user = getUserId(req); if (!id_user) return res.status(400).json({ message:"missing userId (X-User-Id)" });
    const { title, description, picture } = req.body;
    if (!title || !description) return res.status(400).json({ message:"title and description are required" });
    const id = await recipes.create({ id_user, title, description, picture });
    res.status(201).json({ id });
  } catch(e){ next(e); }
};
export const mine = async (req,res,next)=>{
  try {
    const id_user = getUserId(req); if (!id_user) return res.status(400).json({ message:"missing userId (X-User-Id)" });
    res.json(await recipes.listByAuthor(id_user));
  } catch(e){ next(e); }
};
