const express = require("express");
const { claimDeal, getMyClaims } = require("../controllers/claimController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/:dealId", protect, claimDeal);
router.get("/my", protect, getMyClaims);

module.exports = router;
