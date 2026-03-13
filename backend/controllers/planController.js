const Plan = require("../models/Plan");


// CREATE PLAN

exports.createPlan = async (req, res) => {

    try {

        const { name, price, duration, benefits } = req.body;

        const newPlan = new Plan({
            name,
            price,
            duration,
            benefits
        });

        await newPlan.save();

        res.status(201).json({
            message: "Plan created successfully",
            plan: newPlan
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};



// GET ALL PLANS

exports.getPlans = async (req, res) => {

    try {

        const plans = await Plan.find();

        res.json(plans);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};



// UPDATE PLAN

exports.updatePlan = async (req, res) => {

    try {

        const updatedPlan = await Plan.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(updatedPlan);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};



// DELETE PLAN

exports.deletePlan = async (req, res) => {

    try {

        await Plan.findByIdAndDelete(req.params.id);

        res.json({
            message: "Plan deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};