import { Router } from "express";
import { list, create, mine } from "../controllers/recipes.controller.js";
const r = Router(); 

r.get("/", list); 
//r.post("/", create); 
r.get("/my", mine); 

export default r;
