import express from "express";
const router = express.Router();

import {
  addOrderItems,
  getMyOrders,
  getOrderById,
  getOrders,
  updateOrderToDelivered,
  updateOrderToDispatched,
} from "../controllers/orderController.js";

import { protect, admin } from "../middleware/auth.js";

// CUSTOMER
router.route("/")
  .post(protect, addOrderItems)
  .get(protect, admin, getOrders);

router.route("/myorders").get(protect, getMyOrders);
router.route("/:id").get(protect, getOrderById);

// ADMIN
router.put("/:id/dispatch", protect, admin, updateOrderToDispatched);
router.put("/:id/deliver", protect, admin, updateOrderToDelivered);

export default router;
