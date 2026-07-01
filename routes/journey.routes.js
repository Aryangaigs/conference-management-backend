const express = require("express");

const router = express.Router();

const{

    getJourneys,

    getJourney,

    createJourney,

    updateJourney,

    deleteJourney

}=require("../controllers/journey.controller");


router.get("/",getJourneys);

router.get("/:id",getJourney);

router.post("/",createJourney);

router.put("/:id",updateJourney);

router.delete("/:id",deleteJourney);

module.exports = router;