const mongoose = require("mongoose");

const journeySchema = new mongoose.Schema({

    journeyName:{

        type:String,

        required:true

    },

    campaign:{

        type:String,

        required:true

    },

    trigger:{

        type:String,

        required:true

    },

    waitDays:{

        type:Number,

        required:true,

        default:1

    },

    condition:{

        type:String,

        required:true

    },

    yesAction:{

        type:String,

        required:true

    },

    noAction:{

        type:String,

        required:true

    },

    status:{

        type:String,

        enum:["Active","Inactive"],

        default:"Active"

    }

},
{
    timestamps:true
});

module.exports = mongoose.model("Journey",journeySchema);