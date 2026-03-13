const Membership = require("../models/Membership");
const Plan = require("../models/Plan");


// SUBSCRIBE TO PLAN

exports.subscribePlan = async (req, res) => {

    try {

        const { userId, planId } = req.body;

        const plan = await Plan.findById(planId);

        if (!plan) {
            return res.status(404).json({
                message: "Plan not found"
            });
        }

        const startDate = new Date();

        const expiryDate = new Date();

        expiryDate.setMonth(expiryDate.getMonth() + parseInt(plan.duration));

        const membership = new Membership({
            userId,
            planId,
            startDate,
            expiryDate
        });

        await membership.save();

        res.json({
            message: "Membership activated",
            membership
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};



// GET USER MEMBERSHIP

exports.getUserMembership = async (req, res) => {

    try {

        const memberships = await Membership.find({
            userId: req.params.userId
        }).populate("planId");

        res.json(memberships);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};