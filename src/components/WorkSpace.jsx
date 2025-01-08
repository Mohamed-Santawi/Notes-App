import { useContext, useState, useEffect } from "react";
import { DataContext } from "../DataContext"; // Import the context
import plus from "@assets/plus.png";

export function WorkSpace() {
  const { selectedNote, updateNote } = useContext(DataContext); // Access selected note and update function from context
  const [isEditing, setIsEditing] = useState(false);
  const [description, setDescription] = useState("");
  // Effect to initialize description when selectedNote changes
  useEffect(() => {
    if (selectedNote) {
      setDescription(selectedNote.description || "");
    }
  }, [selectedNote]);

  const handleEditClick = () => {
    setIsEditing(!isEditing); // Toggle edit mode
  };

  const handleSave = () => {
    // Ensure that updateNote correctly updates the selected note
    if (selectedNote) {
      updateNote({
        ...selectedNote,
        description, // Update the description in the selectedNote
      }); // Save the updated description
    }
    setIsEditing(false); // Exit edit mode
  };

  if (!selectedNote) {
    return (
      <div className="flex flex-col lg:justify-center mt-12 items-center h-full text-center px-4 w-full">
        <h2 className="lg:text-xl text-[14px] font-semibold text-gray-600 mb-4">
          No Notes Found
        </h2>
        <p className="text-gray-500 text-[12px] lg:text-base">
          Add a note to start organizing your workspace
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col justify-center h-full pt-16 items-center px-4 sm:px-6 md:px-8 lg:px-10 w-full max-w-full">
      <div className="text-left w-full mb-8">
        <h1 className="lg:text-[26px] text-[13px] md:text-[26px] mb-3 w-full">
          {selectedNote.title}
        </h1>
        <p className="text-para text-[11px] lg:text-[14px] mb-4">
          {selectedNote.date} / By {selectedNote.author}
        </p>
        {!isEditing ? (
          <p className="lg:text-base text-[12px] lg:leading-7 leading-6">
            {selectedNote.description || "No description available."}
          </p>
        ) : (
          <textarea
            className="w-full h-32 border border-gray-300 rounded-md p-2 text-sm lg:text-base resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 bg-[#F6F6F6]"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>
        )}
      </div>
      <div className="flex justify-end w-full">
        {!isEditing ? (
          <button
            onClick={handleEditClick}
            className="md:w-[50px] md:h-[50px] w-[40px] h-[40px] rounded-full flex justify-center items-center bg-Text transition hover:bg-[#F58A7B]"
          >
            <img src={plus} className="md:w-6 md:h-6 w-4 h-4" alt="Edit" />
          </button>
        ) : (
          <button
            type="submit"
            onClick={handleSave}
            className=" text-white px-4 py-2 rounded-md bg-Text transition hover:bg-[#F58A7B]"
          >
            Save
          </button>
        )}
      </div>
    </div>
  );
}
