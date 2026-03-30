import React, { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";
import "./styles.css";

const supabase = createClient(
  process.env.REACT_APP_SUPABASE_URL,
  process.env.REACT_APP_SUPABASE_KEY
);

function App() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");

  const fetchNotes = async () => {
    const { data } = await supabase.from("notes").select("*");
    setNotes(data || []);
  };

  const addNote = async () => {
    if (!text) return;
    await supabase.from("notes").insert([{ content: text }]);
    setText("");
    fetchNotes();
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div className="app">
      <h1>Shift Notes Hub</h1>
      <button onClick={addNote}>+ Nuova Nota</button>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      {notes.map((n) => (
        <div key={n.id} className="card">{n.content}</div>
      ))}
    </div>
  );
}

export default App;
