import { Router } from "express";
import { add, list } from "../controllers/favorites.controller.js";
const r = Router(); 

r.post("/:recipeId", add); 
r.get("/", list); 

export default r;

