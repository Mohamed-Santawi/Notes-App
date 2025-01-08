/* eslint-disable react-hooks/exhaustive-deps */
import { DataContext } from "../DataContext";
import clsx from "clsx";
import { useContext, useEffect, useState } from "react";
import { debounce } from "lodash";
import iconBoard from "@assets/icon-board.svg";
import addIcon from "@assets/add.png";
import { SearchInput } from "./SearchInput";
import { truncateText } from "./utils"; // Utility function for text truncation
import { useNavigate } from "react-router-dom";

export function SideMenu() {
  const { data, setData, setSelectedNote } = useContext(DataContext);
  const [selectedNoteId, setSelectedNoteId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate(); // Hook for navigation

  const handleAddNewNote = () => {
    navigate("/add-note"); // Navigate to the AddNote page
  };

  const filteredData = searchQuery
    ? data.filter(
        (item) =>
          item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : data;
  const filteredPinnedData = filteredData.filter(
    (item) => item.type === "pinned"
  );
  const filteredNotesData = filteredData.filter((item) => item.type === "note");
  const searchInputHandler = debounce((query) => {
    setSearchQuery(query);
  }, 1000);
  const handleSelectNote = (noteId) => {
    const selected = data.find((item) => item.id === noteId);
    setSelectedNote(selected); // Set the selected note in context
    setSelectedNoteId(noteId); // Update the local selected note ID
  };
  const onDelete = (noteId) => {
    if (window.confirm("Are you sure you want to delete this note?")) {
      setData((prevData) => {
        const updatedData = prevData.filter((item) => item.id !== noteId);
        localStorage.setItem("data", JSON.stringify(updatedData));
        // Handle selection of another note if the deleted note was selected
        if (selectedNoteId === noteId) {
          if (updatedData.length > 0) {
            setSelectedNoteId(updatedData[0].id); // Auto-select the first remaining note
            setSelectedNote(updatedData[0]);
          } else {
            setSelectedNoteId(null); // No notes left
            setSelectedNote(null);
          }
        }
        return updatedData;
      });
    }
  };

  useEffect(() => {
    // Auto-select the first note on initial render
    if (data.length > 0) {
      handleSelectNote(data[0].id);
    }
  }, [data]);

  return (
    <div className="flex lg:max-w-screen-xl  relative min-h-screen items-stretch">
      <aside className="side-menu w-[180px] md:w-[290px] h-full min-h-full border-r border-lines-light bg-[#f6f6f6] lg:p-6 py-4 px-3">
        <p className="mt-2 mb-4 lg:text-[15px] text-[13px] font-aclonica font-normal text-[#EC7160] leading-[17px]">
          Almdrasa-Notes
        </p>
        <SearchInput onSearchChange={searchInputHandler} />
        <div className="mt-10">
          {filteredData.length > 0 ? (
            <ul className="mt-6">
              {filteredData.map((item) => (
                <li
                  key={item.id}
                  className="flex gap-2 justify-between lg:mb-3 mb-1 w-full lg:text-[12px] text-[11px]"
                >
                  <button
                    className={clsx(
                      "flex items-center lg:text-[13px] text-[11px] text-left lg:gap-4 gap-3 justify-center rounded-lg lg:px-4 px-2 py-2 text-medium-grey transition hover:bg-[#EC7160]/10 hover:text-[#EC7160]",
                      {
                        "bg-[#EC7160] text-white": selectedNoteId === item.id,
                      }
                    )}
                    onClick={() => handleSelectNote(item.id)}
                  >
                    <img
                      src={iconBoard}
                      alt=""
                      className="w-2 h-2 lg:w-4 lg:h-4"
                    />
                    {truncateText(item.title, 25)}
                  </button>
                  <button
                    className="text-Text"
                    onClick={() => onDelete(item.id)}
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="flex items-center justify-center text-gray-500 md:text-base text-[11px]">
              No Notes Found
            </p>
          )}
          {/* Add New Note Button */}
          <button
            className="flex items-center justify-center w-full rounded-lg px-4 py-4 md:text-base text-[11px] text-[#898989] transition hover:bg-[#EC7160]/10 hover:text-[#EC7160] mt-4"
            onClick={handleAddNewNote}
          >
            <img
              src={addIcon}
              className="md:w-6 md:h-6 w-4 h-4 mr-7"
              alt="Add Icon"
            />
            Add New Note
          </button>
        </div>
      </aside>
      <aside className="side-menu -mt-px hidden lg:block lg:w-[300px] h-full border-r border-lines-light bg-white lg:p-6 border-[#E7E7E9] relative min-h-full">
        {filteredPinnedData && filteredPinnedData.length > 0 && (
          <ul>
            <p className="text-sm font-normal text-Text border-b border-[#E7E7E9] relative -mx-6 pl-6 pr-6 py-3">
              PINNED
            </p>
            {/* <p className="text-sm font-normal text-Text mb-3">PINNED</p> */}
            {filteredPinnedData.map((item) => (
              <li
                key={item.id}
                className={clsx(
                  "relative -mx-6 pl-6 pr-6 py-3 border-b border-[#E7E7E9]",
                  {
                    "bg-[#F6F6F6]": selectedNoteId === item.id,
                  }
                )}
              >
                <p className="text-base my-2">
                  {" "}
                  {truncateText(item.title, 30)}
                </p>
                <p className="text-[13px] text-para mb-3">
                  {truncateText(item.description, 70)}
                </p>
                <div className="flex items-center justify-between text-[13px]">
                  <p className="text-para">{item.date}</p>
                  <button
                    className="text-Text"
                    onClick={() => onDelete(item.id)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
        {filteredNotesData && filteredNotesData.length > 0 && (
          <ul>
            <p className="text-sm font-normal text-Text border-b border-[#E7E7E9] relative -mx-6 pl-6 pr-6 py-3">
              Notes
            </p>
            {filteredNotesData.map((item) => (
              <li
                key={item.id}
                className={clsx(
                  "relative -mx-6 pl-6 pr-6 py-3 border-b border-[#E7E7E9]",
                  {
                    "bg-[#F6F6F6]": selectedNoteId === item.id,
                  }
                )}
              >
                {" "}
                <p className="text-base my-2">{truncateText(item.title, 30)}</p>
                <p className="text-[13px] text-para mb-3">
                  {truncateText(item.description, 70)}
                </p>
                <div className="flex items-center justify-between text-[13px]">
                  <p className="text-para">{item.date}</p>
                  <button
                    className="text-Text"
                    onClick={() => onDelete(item.id)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </aside>
    </div>
  );
}

