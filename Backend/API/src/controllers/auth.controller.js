import bcrypt from "bcryptjs";
import * as users from "../dao/users.dao.js";

export const register = async (req,res,next)=>{
  try {
    const { username, email, password, profile_img } = req.body;
    if (!username || !email || !password || !profile_img)
      return res.status(400).json({ message:"username, email, password, profile_img are required" });

    if (await users.findByUsername(username)) return res.status(409).json({ message:"username taken" });
    if (await users.findByEmail(email)) return res.status(409).json({ message:"email already registered" });

    const hash = await bcrypt.hash(password, 10);
    const created = await users.create({ username, email, password: hash, profile_img });
    res.status(201).json({ ok:true, user: created });
  } catch(e){ next(e); }
};

export const login = async (req,res,next)=>{
  try {
    const { username, password } = req.body;
    const u = await users.findByUsername(username);
    if (!u) return res.status(401).json({ message:"invalid credentials" });
    const ok = await bcrypt.compare(password, u.password);
    if (!ok) return res.status(401).json({ message:"invalid credentials" });
    res.json({ ok:true, user:{ id:u.id, username:u.username, email:u.email, profile_img:u.profile_img }});
  } catch(e){ next(e); }
};
