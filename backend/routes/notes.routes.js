import express from 'express';
import { createNote } from '../controllers/notes.controller.js';

const router = express.Router();

router.post('/create-note', createNote);
// add a quick GET to verify the route mount
router.get("/get-notes",getNotes)
router.put("/update-note/:id",updateNote)
router.delete("/delete-note/:id",deleteNote)

export default router;