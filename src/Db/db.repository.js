import { User } from "./models/User/User.model.js";
import { Auth } from "./models/Auth/Auth.model.js";
export class DBrepository {
  Model;
  constructor(model) {
    this.Model = model;
  }
  async create(item) {
    const doc = new this.Model(item);
    return await doc.save();
  }

  async update(filter, update, options = {}) {
    return await this.Model.findOneAndUpdate(filter, update, options);
  }
  async getOne(filter, projection = {}, options = {}) {
    return await this.Model.findOne(filter, projection, options);
  }
  async getAll(filter = {}, projection = {}, options = {}) {
    return await this.Model.find(filter, projection, options);
  }
  async delete(filter) {
    return await this.Model.deleteOne(filter);
  }
}

const userRepository = new DBrepository(Auth,User);
