import { authRepository } from "../../Db/index.js";

const CheckAuth = async (filter) => {
  return await authRepository.getOne(filter);
};

export { CheckAuth };
