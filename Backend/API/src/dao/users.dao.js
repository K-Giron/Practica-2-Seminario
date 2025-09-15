import {db} from '../config/db.js';
const T = 'Users';

export const findByUsername = (username) => db(T).where({username}).first();
export const findByEmail = (email) => db(T).where({email}).first();
export const create = async({username, email, password, profile_img}) =>{
    const [id] = await db(T).insert({username, email, password, profile_img});
    return {id, username, email, profile_img};
};
