import {Router} from "express"
import { profile, allUsers, deleteUser, updateUser } from "./user.service.js"
const router = Router()

router.get("/:userId", async (req, res, next) => {
    const result = await profile(req.params.userId)
    return res.status(200).json({Message: "Profile", result})
})

router.patch("/:userId", async (req, res, next) => {
    const result = await updateUser(req.params.userId, req.body)
    return res.status(200).json({Message: "Edited Successfully", result})
})

router.delete("/:userId", async (req, res, next) => {
    const result = await deleteUser(req.params.userId)
    return res.status(200).json({Message: "Deleted Successfully", result})
})

router.get("/", async (req, res, next) => {
    const result = await allUsers()
    return res.status(200).json({Message: "All Users", result})
})

export default router