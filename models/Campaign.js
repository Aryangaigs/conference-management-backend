const mongoose = require("mongoose");

const campaignSchema = new mongoose.Schema({

    campaignName:{

        type:String,

        required:true

    },

    objective:{

        type:String,

        required:true

    },

    subject:{

        type:String,

        required:true

    },

    previewText:{

        type:String,

        required:true

    },

    emailContent:{

        type:String,

        required:true

    },

    ctaButton:{

        type:String,

        required:true

    },

    ctaUrl:{

        type:String,

        required:true

    },

    audience:{

        type:String,

        required:true

    },

    status:{

        type:String,

        enum:["Draft","Published"],

        default:"Draft"

    }

},
{
timestamps:true
});

module.exports = mongoose.model("Campaign",campaignSchema);