import express from 'express'
import { createNote, putNote, deleteNote, getAllNotes,getNoteById } from '../controller/notesController.js'

const router = express.Router();
router.get("/", getAllNotes)
// fetching a specific note: 
router.get("/:id", getNoteById)
router.post("/", createNote)
router.put("/:id", putNote)
router.delete("/:id", deleteNote)
// app.post("api/notes", (req,res) => {
//     res.status(201).json({message:"Note created successfully"})
// })
// app.delete("api/notes/:id", (req,res) => {
//     res.status(200).json({message:"Note deleted successfully"})
// })
// app.put("api/notes/:id", (req,res) => {
//     res.status(200).json({message:"Note updated successfully"})
// })

export default router;