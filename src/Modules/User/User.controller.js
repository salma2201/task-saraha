import { Router } from "express";
import { getprofile } from "./User.service.js";
import { NotFoundException } from "../../common/utilities/error.utiles.js";
import { MESSAGE } from "../../common/constant/message.constant.js";
import { decryption } from "../../common/utilities/encryption.js";
import jwt from "jsonwebtoken"; 
const router = Router();
router.get("/", async (req, res, next) => {
const {authorization}=req.headers
const payload= jwt.verify(authorization,"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9")
console.log(payload)
  const user = await getprofile({ _id: payload.sub});
  if (!user) throw new NotFoundException(MESSAGE.user.notFound);
  if (user.phone) {
    user.phone = decryption(user.phone);
  }
  return res.status(200).json({ success: true, message: "done", data: user });
});
export default router;
