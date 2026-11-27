import { Schema, model } from "mongoose"

const productSchema = new Schema(
  {
    name: {
      type: String,
      require: [true, "Product Name Required"],
      trim: true,
      maxLength: [120, "Name can not extend 120 characters"],
    },
    description: {
      type: String,
      require: true,
    },
    price: {
      type: Number,
      require: [true, "Product Price Required"],
      min: 0,
    },
    category: {
      type: String,
      require: true,
      enum: {
        value: [
          "Electronics",
          "Books",
          "Clothing",
          "Home",
          "Beauty",
          "Sports",
          "Toys",
          "Grocery",
          "Automotive",
          "Health",
        ],
        message: "Please Select a Valid Category.",
      },
    },
    stock: {
      type: Number,
      require: true,
      default: 0,
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    images: [
      {
        publicId: {
          type: String,
          require: true,
        },
        url: {
          type: String,
          require: true,
        },
      },
    ],
    isFeatured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

export const productModel = model("Product", productSchema)