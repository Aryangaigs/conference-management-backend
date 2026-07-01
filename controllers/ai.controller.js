const { generateEmail } = require("../utils/gemini");

exports.generateAIEmail = async (req, res) => {

    try {

        const {

            objective,

            audience,

            cta

        } = req.body;

        if (!objective || !audience || !cta) {

            return res.status(400).json({

                success: false,

                message: "All fields are required"

            });

        }

        const result = await generateEmail(

            objective,

            audience,

            cta

        );

        let parsed;

        try {

            parsed = JSON.parse(result);

        } catch {

            const cleaned = result
                .replace(/```json/g, "")
                .replace(/```/g, "")
                .trim();

            parsed = JSON.parse(cleaned);

        }

        res.json({

            success: true,

            data: parsed

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};