import { UserModel } from "../../DB/models/index.js";

export const signup = async (input) => {
  const { Email, Name, Age, Password } = input;
  const checkDuplicated = await UserModel.findOne({ Email });
  if (checkDuplicated) {
    throw new Error(`This Email is already registered`, {
      cause: { status: 409 },
    });
  }
  const user = await UserModel.insertOne({ Email, Name, Age, Password });
  return user;
};

export const login = async (input) => {
  const { Email, Password } = input;
  const user = await UserModel.findOne({ Email, Password });
  if (!user) {
    throw new Error(`There is no account Registered With This Credentials`, {
      cause: { status: 404 },
    });
  }
  return user;
};

