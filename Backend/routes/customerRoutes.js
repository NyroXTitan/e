const express = require("express");
const router = express.Router();
const customerController = require("../middleware/controllers/customerController");
const upload = require("../middleware/upload");

// Auth
router.post("/register", customerController.registerCustomer);
router.post("/login", customerController.loginCustomer);

// CRUD
router.get("/", customerController.getAllCustomers);
router.get("/:id", customerController.getCustomerById);
router.put("/:id", upload.single('profile_image'), customerController.updateCustomer);
router.delete("/:id", customerController.deleteCustomer);

// Cart
router.post("/:id/cart", customerController.addToCart);
router.delete("/:id/cart/:productId", customerController.removeFromCart);

// Orders
router.get("/:id/orders", customerController.getCustomerOrders);

module.exports = router;