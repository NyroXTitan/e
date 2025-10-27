const express = require("express");
const router = express.Router();
const sellerController = require("../middleware/controllers/sellerController");
const upload = require("../middleware/upload");

// Auth
router.post("/register", sellerController.registerSeller);
router.post("/login", sellerController.loginSeller);

// CRUD
router.get("/", sellerController.getAllSellers);
router.get("/:id", sellerController.getSellerById);
router.put("/:id", upload.single('profile_image'), sellerController.updateSeller);
router.patch("/:id/verify", sellerController.verifySeller);
router.delete("/:id", sellerController.deleteSeller);

// Pets
router.post("/:id/pets", upload.fields([
  { name: 'images', maxCount: 5 },
  { name: 'medical_report', maxCount: 1 }
]), sellerController.registerPet);
router.put("/:id/pets/:petIndex", upload.fields([
  { name: 'images', maxCount: 5 },
  { name: 'medical_report', maxCount: 1 }
]), sellerController.updatePet);
router.patch("/:id/pets/:petIndex/verify", sellerController.verifyPet);
router.patch("/:id/pets/:petIndex/reapply", sellerController.reapplyPet);
router.delete("/:id/pets/:petIndex", sellerController.deletePet);

module.exports = router;
