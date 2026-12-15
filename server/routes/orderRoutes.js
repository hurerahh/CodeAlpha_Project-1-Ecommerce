
import express from "express";

import protect from "../middleware/authMiddleware.js";

import {
  createOrder,
  getMyOrders,
  getOrderById,
} from "../controllers/orderController.js";

const router = express.Router();

// All order routes require login
router.use(protect);

router.post("/checkout", createOrder);
router.get("/my-orders", getMyOrders);
router.get("/:id", getOrderById);

export default router;
