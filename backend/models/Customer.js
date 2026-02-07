import mongoose from "mongoose";

const customerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Customer name is required"]
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"]
    },
    company: {
      type: String,
      required: true
    },
    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Customer", customerSchema);

