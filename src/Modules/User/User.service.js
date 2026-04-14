import {userRepository} from "../../Db/index.js"

export const getprofile=async(filter)=>{
    return await  userRepository.getOne(filter)
}
export const AddUser=async(data)=>{
    return await userRepository.create(data)
}