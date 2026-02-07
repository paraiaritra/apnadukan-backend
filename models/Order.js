// backend/models/Order.js
import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema(
  {
    // किस user ने order किया
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    // Order items
    orderItems: [
      {
        name: { type: String, required: true },
        quantity: { type: Number, required: true },
        image: { type: String, required: true },
        price: { type: Number, required: true },
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Product',
          required: true,
        },
        deliveryType: {
          type: String,
          enum: ['quick', 'scheduled'],
          default: 'quick',
        },
      },
    ],

    // User delivery details (important for admin)
    shippingAddress: {
      village: { type: String, required: true },
      landmark: { type: String },
      mobile: {
        type: String,
        required: true,
        match: [/^\d{10}$/, 'Invalid mobile number'],
      },
    },

    // Payment (future proof)
    paymentMethod: {
      type: String,
      enum: ['COD'],
      default: 'COD',
    },

    totalPrice: {
      type: Number,
      required: true,
    },

    // 🔥 Order Tracking Status
    status: {
      type: String,
      enum: [
        'Processing',      // order placed
        'Dispatched',      // admin dispatched
        'Out for Delivery',
        'Delivered',
        'Cancelled',
      ],
      default: 'Processing',
    },

    // Admin actions timestamps
    dispatchedAt: { type: Date },
    deliveredAt: { type: Date },
  },
  {
    timestamps: true, // createdAt, updatedAt
  }
);

const Order = mongoose.model('Order', orderSchema);
export default Order;
