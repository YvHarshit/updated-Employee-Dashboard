import {getUsers, addUser, getUserByID, deleteUserByID, updateUserByID} from "../controllers/user.controller.js"
import {Router} from "express";
import logger from "../middleware/loggers.js"
import { validate } from "../middleware/zodValidation.js";
import {zodValidSchema} from "../validators/zodSchema.js"


const router = Router();

router.get("/users",logger, getUsers)
router.post("/add-user",validate(zodValidSchema), addUser)
router.get("/user/:Eid", getUserByID)
router.delete("/user/:Eid", deleteUserByID)
router.put("/user/:Eid", updateUserByID)

export default router;