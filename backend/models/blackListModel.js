import mongoose from "mongoose";
const blackListSchema = new mongoose.Schema(
  {
    token: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
);
const BlackLists =  mongoose.model("BlackLists", blackListSchema);
export default BlackLists;