import { useState } from "react";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import Movies from "./components/Movies";

function App() {

  const [searchTerm, setSearchTerm] = useState("Avengers");

  return (
    <>
      <Navbar />
      <SearchBar setSearchTerm={setSearchTerm} />
      <Movies searchTerm={searchTerm} />
    </>
  );

}

export default App;