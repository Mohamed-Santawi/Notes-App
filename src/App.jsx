// App.jsx
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./components/Home";
import { AddNote } from "./components/AddNote";
import { DataContext } from "./DataContext";
import { useState } from "react";

function App() {
  const [data, setData] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);

  // Update note function
  const updateNote = (updatedNote) => {
    setData((prevData) => {
      return prevData.map((note) =>
        note.id === updatedNote.id ? updatedNote : note
      );
    });
  };
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <DataContext.Provider
          value={{ data, setData, selectedNote, setSelectedNote, updateNote }}
        >
          <Home />
        </DataContext.Provider>
      ),
    },
    {
      path: "/add-note",
      element: (
        <DataContext.Provider
          value={{ data, setData, selectedNote, setSelectedNote, updateNote }}
        >
          <AddNote />
        </DataContext.Provider>
      ),
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
