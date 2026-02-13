import {Router} from "express"
import { profile, allUsers } from "./user.service.js"
const router = Router()

router.get("/:userId", async (req, res, next) => {
    const result = await profile(req.params.userId)
    return res.status(200).json({Message: "Done", result})
})

router.get("/", async (req, res, next) => {
    const result = await allUsers()
    return res.status(200).json({Message: "Done", result})
})

export default router