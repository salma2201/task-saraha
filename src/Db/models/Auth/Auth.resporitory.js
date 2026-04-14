import { DBrepository } from "../../db.repository.js";
import { Auth } from "./Auth.model.js";

class AuthRepository extends DBrepository {
  constructor() {
    super(Auth);
  }
}
export const authRepository = new AuthRepository();
