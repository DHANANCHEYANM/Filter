import { useEffect, useState } from "react";
import CharacterCard from "./components/CharacterCard.jsx";
import Filters from "./components/Filters.jsx";
import "./App.css";

function App() {
  const [characters, setCharacters] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [gender, setGender] = useState("");

  useEffect(() => {
    fetch(`https://rickandmortyapi.com/api/character/?page=${page}`)
      .then((res) => res.json())
      .then((data) => {
        setCharacters(data.results);
        setTotalPages(data.info.pages);
      });
  }, [page]);

  const filteredCharacters = characters.filter((char) => {
    return (
      char.name.toLowerCase().includes(search.toLowerCase()) &&
      (status === "" || char.status === status) &&
      (gender === "" || char.gender === gender)
    );
  });

  return (
    <div className="container">
      <h1>Rick & Morty Character Explorer</h1>

      <Filters
        search={search}
        setSearch={setSearch}
        setStatus={setStatus}
        setGender={setGender}
      />

      <div className="grid">
        {filteredCharacters.map((char) => (
          <CharacterCard key={char.id} character={char} />
        ))}
      </div>

      {/* Pagination */}
      <div className="pagination">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Prev
        </button>

        <span>
          Page {page} of {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default App;
