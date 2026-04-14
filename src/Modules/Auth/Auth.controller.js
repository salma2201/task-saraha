import { CheckAuth } from "./Auth.service.js";
import { Router } from "express";
import { SYS_ROLE } from "../../common/constant/role.js";
import { hash, comparehash } from "../../common/utilities/bcrypt.js";
import { BadRequestException } from "../../common/utilities/error.utiles.js";
import jwt from "jsonwebtoken";
//import {MESSAGE} from "../../common/constant/message.constant.js"
const router = Router();

router.post("/signup", async (req, res, next) => {
  const { email, Phone } = req.body;
  const UserExists = await CheckAuth({
    $or: [
      { email: { $eq: email, $exists: true, $ne: null } },
      { Phone: { $eq: Phone, $exists: true, $ne: null } },
    ],
  });

  req.body.role = SYS_ROLE;
  req.body.password = await hash(req.body.password); //>>hash password here before saving to database
  if (req.body.phone) {
    req.body.phone = encryption(phone);
  }
  res.status(201).json({ message: "user already exist " });
});
router.post("/login", async (req, res, next) => {
  const { email, password } = req.body;
  const UserExists = await CheckAuth({
    email: { $eq: email, $exists: true, $ne: null },
  });
  const match = await comparehash(
    password,
    UserExists?.password ||
      "$2y$10$uWSNgQgJ02eA/zD5Bc2ALuYPGbexL6dlZ5kvEch9V80PC4FxgqNAu",
  );
  if (!match) throw new BadRequestException("invalid credentials");
  if (!UserExists) throw new BadRequestException("invalid credentials");
  const userData = JSON.parse(JSON.stringify(UserExists));
  delete userData.password;
  const accessToken=jwt.sign({sub:UserExists._id,role:UserExists.role},
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9"
    
  )
  res
    .status(200)
    .json({ message: "login successful", success: true, data: { accessToken } });
});
export default router;
