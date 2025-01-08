import { SearchInput } from "./SearchInput";
import { DataContext } from "../DataContext";
import { debounce } from "lodash";
import iconBoard from "@assets/icon-board.svg";
import { useContext, useState } from "react";
import { truncateText } from "./utils"; // Utility function for text truncation
import { useNavigate } from "react-router-dom";
export function AddNote() {
  const { data, setData } = useContext(DataContext);
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [formState, setFormState] = useState({
    title: "",
    author: "",
    description: "",
  });
  const [noteType, setNoteType] = useState("note");
  const filteredData = searchQuery
    ? data.filter(
        (item) =>
          item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : data;
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormState((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };
  const searchInputHandler = debounce((query) => {
    setSearchQuery(query);
  }, 1000);
  const onSubmitHandler = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const title = formData.get("title");
    const author = formData.get("author");
    const description = formData.get("description");

    if (!title || !author || !description) {
      alert("Please fill in all fields!");
      return;
    }

    const newNote = {
      id: data.length + 1,
      title,
      author,
      description,
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      type: noteType, // Default type as 'note'
    };

    setData((prev) => [...prev, newNote]);
    setFormState({ title: "", author: "", description: "" }); // Reset form
    navigate("/");
  };

  return (
    <div className="flex w-full">
      <aside className="side-menu -mt-px w-[170px] md:w-[240px] lg:w-[300px] h-[2450px] border-r border-lines-light bg-[#f6f6f6] lg:p-6 py-4 px-3">
        <p className="mt-2 mb-4 lg:text-[15px] text-[13px] font-aclonica font-normal text-[#EC7160] leading-[17px]">
          Almdrasa-Notes
        </p>
        <SearchInput onSearchChange={searchInputHandler} />
        <div className="mt-10">
          {filteredData.length > 0 ? (
            <ul className="my-8 text-[#303030] md:px-4 px-1 ">
              {filteredData.map((item) => (
                <li
                  key={item.id}
                  className="flex justify-between lg:gap-4 gap-3 items-center lg:mb-4 mb-2 lg:text-[14px] text-[11px] "
                >
                  <img
                    src={iconBoard}
                    alt=""
                    className="w-2 h-2 lg:w-4 lg:h-4"
                  />
                  <p className="text-left w-full">
                    {" "}
                    {truncateText(item.title, 18)}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-center text-gray-500">Notes</p>
          )}
          <div className="flex items-center lg:gap-4 gap-2">
            <span className="inline-block w-[20px] h-0 border-t-[3px] rotate-[-90deg] border-[#EC7160]"></span>
            <p className="lg:text-base text-[12px] font-normal">Add Note</p>
          </div>
        </div>
      </aside>

      <div className="felx flex-1 lg:w-full lg:max-w-[550px] max-w-[330px] mx-auto px-4 py-8 mt-5">
        <form
          className="flex flex-col justify-center items-center lg:max-w-[600px] lg:h-[554px] mx-auto"
          onSubmit={onSubmitHandler}
        >
          <h1 className="lg:text-[26px] text-[14px] text-[#303030] mb-6">
            Add Note
          </h1>
          <label
            htmlFor="title"
            className="text-[11px] lg:text-base mb-2 self-start text-[#898989]"
          >
            Title*
          </label>
          <input
            id="title"
            type="text"
            name="title"
            value={formState.title}
            onChange={handleInputChange}
            className="text-[11px] lg:text-sm text-[#303030] w-full border border-gray-300 rounded-md p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-[#F6F6F6]"
            placeholder="Enter the title"
          />
          <label
            htmlFor="author"
            className="text-[11px] lg:text-base mb-2 self-start text-[#898989]"
          >
            Author*
          </label>
          <input
            id="author"
            type="text"
            name="author"
            value={formState.author}
            onChange={handleInputChange}
            className="text-[11px] lg:text-sm text-[#303030] w-full border border-gray-300 rounded-md p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-[#F6F6F6]"
            placeholder="Enter the author"
          />

          {/* Your Note Field */}
          <label
            htmlFor="note"
            className="text-[11px] lg:text-base mb-2 self-start text-[#898989]"
          >
            Your Note*
          </label>
          <textarea
            id="note"
            className="text-[11px] lg:text-sm text-[#303030] w-full border border-gray-300 rounded-md p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-[#F6F6F6]"
            rows="4"
            name="description"
            value={formState.description}
            onChange={handleInputChange}
            placeholder="Write your note here"
          ></textarea>
          <div className="flex flex-col lg:flex-row lg:justify-start lg:gap-12 justify-between gap-2 w-full mt-6 px-1">
            <button
              type="submit"
              className="bg-Text lg:text-base text-[10px] text-white py-2 px-2 lg:px-4  rounded-md hover:bg-[#F58A7B] transition"
              onClick={() => setNoteType("note")}
            >
              Add Note
            </button>
            <button
              type="submit"
              className="bg-Text lg:text-base text-[10px] text-white py-2 px-2 lg:px-4 rounded-md hover:bg-[#F58A7B] transition"
              onClick={() => setNoteType("pinned")}
            >
              Add Pinned Note
            </button>
            <button
              type="button"
              className="bg-gray-400 lg:text-base text-[10px] text-white py-2 px-2 lg:px-4 rounded-md hover:bg-gray-500 transition"
              onClick={() => navigate("/")}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
