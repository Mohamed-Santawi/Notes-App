import { useContext, useEffect } from "react";
import { DataContext } from "../DataContext";
import { SideMenu, WorkSpace } from "../components";
import initialData from "../data";
export function Home() {
  const { data, setData, selectedNote, setSelectedNote, updateNote } =
    useContext(DataContext);
  // Load data from localStorage on initial render
  useEffect(() => {
    try {
      const savedData = localStorage.getItem("data");
      if (savedData) {
        const parsedData = JSON.parse(savedData);
        if (Array.isArray(parsedData) && parsedData.length > 0) {
          setData(parsedData);
        } else {
          setData(initialData);
        }
      }
    } catch (error) {
      console.error("Failed to parse localStorage data:", error);
      setData(initialData); // Fallback to initial data
    }
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    if (data.length > 0) {
      localStorage.setItem("data", JSON.stringify(data));
    }
  }, [data]);

  return (
    <DataContext.Provider
      value={{ data, setData, selectedNote, setSelectedNote, updateNote }}
    >
      <div className="flex">
        <SideMenu />
        <WorkSpace />
      </div>
    </DataContext.Provider>
  );
}
export default Home;
