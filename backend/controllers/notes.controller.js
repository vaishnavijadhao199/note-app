import Note from '../models/note.model.js';
export const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required' });
    }
    const note = new Note({ title, content });
    await note.save();
    res.status(201).json(note);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
export const getNotes = async (req, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    res.status(200).json(notes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
export const updateNote = async (req, res) => {
    try {
      const { id } = req.params;
      const { title, content } = req.body;
      if(!updateNote){
        return res.status(404).json({ error: 'Note not found' });
      }
      return res.status(404).json({message:"Note updated successfully",updateNote})
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
    };
    export const deleteNote = async (req, res) => {
      try {
        const { id } = req.params;
        const deletedNote = await Note.findByIdAndDelete(id);
        if (!deletedNote) {
          return res.status(404).json({ error: 'Note not found' });
        }
        res.status(200).json({ message: 'Note deleted successfully' });
      } catch (error) {
        res.status(500).json({ error: error.message });
      }
    };