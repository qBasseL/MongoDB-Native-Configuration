import { ObjectId } from "mongodb";
import { UserModel } from "../../DB/models/index.js";

export const profile = async (data) => {
    const user = await UserModel.findOne({_id: ObjectId.createFromHexString(data)})
    if (!user) {
        throw new Error(`There is no user under this ID`, {cause: {status: 404}})
    }
    return user
}

export const allUsers = async () => {
    const user = await UserModel.find({}).toArray()
    if (!user) {
        throw new Error(`There is no user under this ID`, {cause: {status: 404}})
    }
    return user
}