import { ObjectId } from "mongodb";
import { UserModel } from "../../DB/models/index.js";

export const profile = async (data) => {
  const user = await UserModel.findOne({
    _id: ObjectId.createFromHexString(data),
  });
  if (!user) {
    throw new Error(`There is no user under this ID`, {
      cause: { status: 404 },
    });
  }
  return user;
};

export const allUsers = async () => {
  const user = await UserModel.find(
    {},
    { projection: { Email: 1, Name: 1, Age: 1, _id: 0 } },
  ).toArray();
  if (!user) {
    throw new Error(`There is no user under this ID`, {
      cause: { status: 404 },
    });
  }
  return user;
};

export const updateUser = async (id, data) => {
  const { Name, Age, Email } = data;
  const user = await UserModel.updateOne(
    { _id: ObjectId.createFromHexString(id) },
    { $set: { Name, Age, Email } },
  );

  if (!user.matchedCount) {
    throw new Error(`Couldn't Update This Profile`);
  }

  return user;
};

export const deleteUser = async (id) => {
  const user = await UserModel.deleteOne({
    _id: ObjectId.createFromHexString(id),
  });

  if (!user.deletedCount) {
    throw new Error(`Couldn't Update This Profile`);
  }

  return user;
};
