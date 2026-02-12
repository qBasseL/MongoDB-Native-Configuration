import { db } from "../db.connection.js";

export const UserModel = await db.createCollection('Users')