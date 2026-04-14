import bcrypt from "bcryptjs"
export async function hash (password){
  return  await bcrypt.hash(password,12)
}
export async function comparehash (password,hashedpassword){
  return await bcrypt.compare(password,hashedpassword)
}