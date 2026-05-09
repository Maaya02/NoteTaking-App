import mongoose from 'mongoose';

// create a schema for the note
// then we create a model based off the schema and export it

// defining the schema (the blueprint)
const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    }
},
    { timestamps: true }, // will give you createdAt and updatedAt if you include this

)
//(compile the model (the tool))
// 'Note' is the name of the model; Mongoose will look for 'users' in the DB
const Note = mongoose.model("Note", noteSchema)

export default Note;