const Campaign = require("../models/Campaign");

// Get All
exports.getCampaigns = async(req,res)=>{
    try {

        const campaigns = await Campaign.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: campaigns.length,
            data: campaigns
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }


};

// Get One
exports.getCampaign = async(req,res)=>{
    try {

        const campaign = await Campaign.findById(req.params.id);

        if (!campaign) {
            return res.status(404).json({
                success: false,
                message: "Campaign not found"
            });
        }

        res.status(200).json({
            success: true,
            data: campaign
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }


};

// Create
exports.createCampaign = async(req,res)=>{
    console.log("POST HIT");
try {

        const campaign = await Campaign.create(req.body);

        res.status(201).json({
            success: true,
            message: "Campaign created successfully",
            data: campaign
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

// Update
exports.updateCampaign = async(req,res)=>{
    try {

        const campaign = await Campaign.findByIdAndUpdate(

            req.params.id,

            req.body,

            {
                new: true,
                runValidators: true
            }

        );

        if (!campaign) {

            return res.status(404).json({
                success: false,
                message: "Campaign not found"
            });

        }

        res.status(200).json({
            success: true,
            message: "Campaign updated successfully",
            data: campaign
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }


};

// Delete
exports.deleteCampaign = async(req,res)=>{
     try {

        const campaign = await Campaign.findByIdAndDelete(req.params.id);

        if (!campaign) {

            return res.status(404).json({
                success: false,
                message: "Campaign not found"
            });

        }

        res.status(200).json({
            success: true,
            message: "Campaign deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};