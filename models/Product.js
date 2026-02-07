// backend/models/Product.js
import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },

    description: { type: String },

    price: { type: Number, required: true },

    originalPrice: { type: Number },

    category: {
      type: String,
      required: true,
      enum: ['grocery', 'veg', 'fashion', 'toys'],
    },

    image: { type: String, required: true },

    stock: { type: Number, default: 0 },

    deliveryType: {
      type: String,
      enum: ['quick', 'scheduled'], // 1–2 hr / 2–3 days
      default: 'quick',
    },

    deliveryTime: {
      type: String,
      default: '1-2 Hours',
    },

    isFeatured: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const Product = mongoose.model('Product', productSchema);
export default Product;
