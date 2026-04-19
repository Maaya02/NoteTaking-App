export const getAllNotes = (req,res) => {
    res.status(200).send("You just fetched all routes ")
}

export const createNote = (req,res) => {
    res.status(201).json({message:"Note Created Successfully"})
}

export const putNote = (req,res) => {
    res.status(200).json({message:"Note updated successfully"})
}

export const deleteNote = (req,res) => {
     res.status(200).json({message:"Note deleted successfully"})
}