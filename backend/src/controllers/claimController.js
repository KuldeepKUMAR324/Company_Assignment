const Claim = require("../models/Claim");
const Deal = require("../models/Deal");


const claimDeal = async (req, res) => {
  try {
    const deal = await Deal.findById(req.params.dealId);

    if (!deal) {
      return res.status(404).json({ message: "Deal not found" });
    }

    if (deal.isLocked && !req.user.isVerified) {
      return res.status(403).json({
        message: "This deal requires account verification"
      });
    }

   
    const claim = await Claim.create({
      user: req.user._id,
      deal: deal._id
    });

    res.status(201).json({
      message: "Deal claimed successfully",
      claim
    });

  } catch (error) {
   
    if (error.code === 11000) {
      return res.status(400).json({
        message: "You have already claimed this deal"
      });
    }

    res.status(500).json({ message: error.message });
  }
};


const getMyClaims = async (req, res) => {
  try {
    const claims = await Claim.find({ user: req.user._id })
      .populate("deal");

    res.status(200).json(claims);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  claimDeal,
  getMyClaims
};
