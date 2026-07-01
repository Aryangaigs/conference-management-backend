const Journey = require("../models/Journey");


// GET ALL

exports.getJourneys = async(req,res)=>{

    try{

        const journeys = await Journey.find().sort({

            createdAt:-1

        });

        res.status(200).json({

            success:true,

            count:journeys.length,

            data:journeys

        });

    }

    catch(error){

        res.status(500).json({

            success:false,

            message:error.message

        });

    }

};


// GET ONE

exports.getJourney = async(req,res)=>{

    try{

        const journey = await Journey.findById(req.params.id);

        if(!journey){

            return res.status(404).json({

                success:false,

                message:"Journey not found"

            });

        }

        res.status(200).json({

            success:true,

            data:journey

        });

    }

    catch(error){

        res.status(500).json({

            success:false,

            message:error.message

        });

    }

};


// CREATE

exports.createJourney = async(req,res)=>{

    try{

        const journey = await Journey.create(req.body);

        res.status(201).json({

            success:true,

            message:"Journey created successfully",

            data:journey

        });

    }

    catch(error){

        res.status(500).json({

            success:false,

            message:error.message

        });

    }

};


// UPDATE

exports.updateJourney = async(req,res)=>{

    try{

        const journey = await Journey.findByIdAndUpdate(

            req.params.id,

            req.body,

            {

                new:true,

                runValidators:true

            }

        );

        if(!journey){

            return res.status(404).json({

                success:false,

                message:"Journey not found"

            });

        }

        res.status(200).json({

            success:true,

            message:"Journey updated successfully",

            data:journey

        });

    }

    catch(error){

        res.status(500).json({

            success:false,

            message:error.message

        });

    }

};


// DELETE

exports.deleteJourney = async(req,res)=>{

    try{

        const journey = await Journey.findById(req.params.id);

        if(!journey){

            return res.status(404).json({

                success:false,

                message:"Journey not found"

            });

        }

        await Journey.findByIdAndDelete(req.params.id);

        res.status(200).json({

            success:true,

            message:"Journey deleted successfully"

        });

    }

    catch(error){

        res.status(500).json({

            success:false,

            message:error.message

        });

    }

};