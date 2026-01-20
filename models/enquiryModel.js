import { model, models, Schema } from "mongoose";

const enquirySchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
      maxlength: [50, "Name must not exceed 50 characters"]
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      match: [
        /^\S+@\S+\.\S+$/,
        "Please provide a valid email address"
      ]
    },
    message: {
      type: String,
      required: [true, "Message is required"],
      trim: true,
      maxlength: [500, "Message must not exceed 500 characters"]
    }
  },
  {
    timestamps: true
  }
);

const enquiryModel =
  models.Enquiry || model("Enquiry", enquirySchema);

export default enquiryModel;
