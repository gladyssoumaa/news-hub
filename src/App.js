import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import NewsCard from "./components/NewsCard";
import { fetchNews } from "./services/api";

function App() {
  const [articles, setArticles] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const delayDebounceFn = setTimeout(
      () => {
        fetchNews(search)
          .then((data) => {
            setArticles(data);
            setLoading(false);
          })
          .catch((err) => {
            console.error(err);
            setArticles([]);
            setLoading(false);
          });
      },
      search.trim() ? 600 : 0,
    );

    return () => clearTimeout(delayDebounceFn);
  }, [search]);

  return (
    <div
      style={{
        backgroundColor: "#fbf9f4",
        minHeight: "100vh",
        paddingBottom: "60px",
        color: "#1c1917",
      }}
    >
      <Navbar />
      <div style={{ maxWidth: "850px", margin: "0 auto", padding: "0 20px" }}>
        <SearchBar search={search} setSearch={setSearch} />

        {loading && (
          <p
            style={{
              textAlign: "center",
              padding: "40px",
              fontFamily: "serif",
              color: "#78350f",
              fontStyle: "italic",
            }}
          >
            Loading editorial updates...
          </p>
        )}

        {!loading && articles.length === 0 && (
          <p
            style={{
              textAlign: "center",
              padding: "40px",
              fontFamily: "serif",
              color: "#57534e",
              fontStyle: "italic",
            }}
          >
            No articles found{" "}
            {search.trim() ? `matching "${search}"` : "for Kenya headlines"}.
          </p>
        )}

        {!loading &&
          articles.map((article, index) => (
            <NewsCard key={index} index={index} article={article} />
          ))}
      </div>
    </div>
  );
}

export default App;
