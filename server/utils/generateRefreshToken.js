import UserModel from "../models/user.model.js";
import jwt from "jsonwebtoken";

const generateRefreshToken = async (userId) => {
     const token = jwt.sign({ id: userId }, process.env.JWT_SECRET_REFRESH_TOKEN, {
        expiresIn: "7d",
      });
      const updateRefreshToken = await UserModel.updateOne(
        { _id: userId },
        { refresh_Token: token }
      );
      return token;
}

export default generateRefreshToken;