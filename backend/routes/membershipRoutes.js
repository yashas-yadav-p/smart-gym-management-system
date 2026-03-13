const express = require("express");

const router = express.Router();

const {
    subscribePlan,
    getUserMembership
} = require("../controllers/membershipController");

router.post("/membership", subscribePlan);

router.get("/membership/:userId", getUserMembership);

module.exports = router;