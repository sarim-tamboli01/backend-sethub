const mongoose = require("mongoose");
const { boolean } = require("yargs");
const { Schema } = mongoose;

const RepositorySchema = new Schema({
    Timestamp:true,
    name:{
        type: String,
        required: true,
        unique: true,   
    },
    description:{
        type: String,
    },
    content: [{
        type: String,
    },],

    visibility:{
        type : Boolean,
        default: true,

    },
    owner:{
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    issues:[{
        type: Schema.Types.ObjectId,
        ref: "Issue",
    }]
});

const Repository = mongoose.model("Repository", RepositorySchema);

module.exports = Repository;