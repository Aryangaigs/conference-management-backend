const express = require("express");

const router = express.Router();

const {

    generateAIEmail

} = require("../controllers/ai.controller");

router.post("/generate", generateAIEmail);

module.exports = router;