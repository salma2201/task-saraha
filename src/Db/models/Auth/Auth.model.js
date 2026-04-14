import { model, Schema } from "mongoose";
import { SYS_GENDER } from "../../../common/constant/gender.js";
import { SYS_ROLE } from "../../../common/constant/role.js";

const schema = new Schema(
  {
    username: {
      type: String,
      required: true,
      minlength: 4,
      maxlength: 20,
      uppercase: true,
    },
    email: {
      type: String,
      required: true,
      trim: true, // remove space before and after email
      lowercase: true, // convert email to lowercase
    },
    password: { type: String, required: true, minlength: 8 },
    gender: {
      type: Number,
      required: true,
      enum: Object.values(SYS_GENDER),
      default: SYS_GENDER.male,
    },
    role: {
      type: Number,
      required: true,
      enum: Object.values(SYS_ROLE),
      default: SYS_ROLE.user,
    },
    age: { type: Number, required: true, min: 0 },
    phoneNumber: {
      type: String,
      required: function () {
        if (this.email) return false;
        return true;
      },
    },
  },
  {
    timestamps: true, // created at and updated at fields will be added automatically
  },
);

const Auth = model("Auth", schema);
export { Auth };
