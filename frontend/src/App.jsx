import { useEffect, useState } from "react";
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5003/api/notes",
});

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);

  // 🟢 SEARCH STATE (STEP 1 - correct place)
  const [search, setSearch] = useState("");

  
  const fetchNotes = async () => {
    try {
      const res = await API.get("/");
      setNotes(res.data);
    } catch (err) {
      console.log("Error fetching notes:", err);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  
  const addNote = async () => {
    try {
      if (!title || !content) return;

      await API.post("/", { title, content });

      setTitle("");
      setContent("");
      fetchNotes();
    } catch (err) {
      console.log("Error adding note:", err);
    }
  };

 
  const deleteNote = async (id) => {
    try {
      await API.delete(`/${id}`);
      fetchNotes();
    } catch (err) {
      console.log("Error deleting note:", err);
    }
  };

  
  const startEdit = (note) => {
    setEditingId(note._id);
    setTitle(note.title);
    setContent(note.content);
  };

  
  const updateNote = async () => {
    try {
      await API.put(`/${editingId}`, {
        title,
        content,
      });

      setEditingId(null);
      setTitle("");
      setContent("");
      fetchNotes();
    } catch (err) {
      console.log("Error updating note:", err);
    }
  };

  return (
    <div style={styles.container}>
      <h1>My Notes</h1>

      {/* 🟢 SEARCH INPUT (STEP 2 - ABOVE FORM) */}
      <input
        type="text"
        placeholder="Search notes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.search}
      />

      {/* FORM */}
      <div style={styles.form}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={styles.input}
        />

        <textarea
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          style={styles.textarea}
        />

        <button
          style={styles.button}
          onClick={editingId ? updateNote : addNote}
        >
          {editingId ? "Update Note" : "Add Note"}
        </button>
      </div>

      {/* NOTES LIST (STEP 3 - FILTER ADDED HERE) */}
      {notes.length === 0 ? (
        <p>No notes found</p>
      ) : (
        <div style={styles.grid}>
          {notes
            .filter((note) =>
              note.title.toLowerCase().includes(search.toLowerCase())
            )
            .map((note) => (
              <div key={note._id} style={styles.card}>
                <h3>{note.title}</h3>
                <p>{note.content}</p>

                <div style={styles.actions}>
                  <button
                    style={styles.editBtn}
                    onClick={() => startEdit(note)}
                  >
                    Edit
                  </button>

                  <button
                    style={styles.deleteBtn}
                    onClick={() => deleteNote(note._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}

export default App;


const styles = {
  container: {
    padding: "20px",
    fontFamily: "Arial",
    background: "#b7d8f9",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },

  search: {
    padding: "10px",
    marginBottom: "15px",
    width: "100%",
    maxWidth: "450px",
    borderRadius: "5px",
    border: "1px solid #290571",
  },

  form: {
    width: "100%",
    maxWidth: "450px",
    background: "white",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(231, 67, 190, 0.72)",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginBottom: "20px",
  },

  input: {
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #f99a9a",
  },

  textarea: {
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #e8b4b4",
    minHeight: "80px",
  },

  button: {
    padding: "10px",
    background: "#111",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },

  grid: {
    width: "100%",
    maxWidth: "900px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "15px",
  },

  card: {
    background: "white",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(232, 59, 59, 0.89)",
  },

  actions: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "10px",
  },

  editBtn: {
    background: "#3498db",
    color: "white",
    border: "none",
    padding: "5px 10px",
    borderRadius: "5px",
    cursor: "pointer",
  },

  deleteBtn: {
    background: "#e74c3c",
    color: "white",
    border: "none",
    padding: "5px 10px",
    borderRadius: "5px",
    cursor: "pointer",
  },
};