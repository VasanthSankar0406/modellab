import React, { useState } from "react";

function NotesApp() {
  const [notes, setNotes] = useState([]);
  const [input, setInput] = useState("");

  const addNote = () => {
    if (input.trim() === "") return;
    setNotes([
      ...notes,
      { id: Date.now(), text: input, editing: false }
    ]);
    setInput("");
  };

  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  const startEdit = (id) => {
    setNotes(notes.map(note =>
      note.id === id ? { ...note, editing: true } : note
    ));
  };

  const saveEdit = (id, newText) => {
    setNotes(notes.map(note =>
      note.id === id ? { ...note, text: newText, editing: false } : note
    ));
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Sticky Notes</h2>
      <div style={{ marginBottom: 10 }}>
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Type a note..."
        />
        <button onClick={addNote}>Add</button>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        {notes.map(note => (
          <div
            key={note.id}
            style={{
              background: "#fffa91",
              padding: 15,
              borderRadius: 8,
              minWidth: 150,
              minHeight: 80,
              boxShadow: "2px 2px 8px #ccc",
              position: "relative"
            }}
          >
            {note.editing ? (
              <>
                <textarea
                  value={note.text}
                  onChange={e => saveEdit(note.id, e.target.value)}
                  style={{ width: "100%", height: 50 }}
                />
                <button
                  onClick={() => saveEdit(note.id, note.text)}
                  style={{ marginTop: 5 }}
                >
                  Save
                </button>
              </>
            ) : (
              <>
                <div>{note.text}</div>
                <button
                  onClick={() => startEdit(note.id)}
                  style={{ position: "absolute", top: 5, right: 35 }}
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteNote(note.id)}
                  style={{ position: "absolute", top: 5, right: 5 }}
                >
                  Delete
                </button>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default NotesApp;