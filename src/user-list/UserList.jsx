import { useState, useEffect } from "react"
import "./UserList.css";
import { useDebounce } from "./useDebounce";

export default function UserList(){
  const[users, setUsers] = useState([])
  const[loading, setLoading] = useState(true)
  const[error, setError] = useState(null)
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 300);
  const [darkMode, setDarkMode] = useState(false);


  useEffect(() => {
  const saved = localStorage.getItem("theme");
  if (saved === "dark") setDarkMode(true);
}, []);

useEffect(() => {
  localStorage.setItem("theme", darkMode ? "dark" : "light");
}, [darkMode]);

useEffect(() => {
  if (darkMode) {
    document.body.classList.add("dark");
  } else {
    document.body.classList.remove("dark");
  }
}, [darkMode]);

 const filteredUsers = users.filter((user) =>
  user.name?.toLowerCase().includes(debouncedSearch.toLowerCase())
);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!res.ok) {
          throw new Error("Gagal mengambil data");
         }

         const data = await res.json();
        setUsers(data);
         } catch (err) {
          setError(err.message);
      } finally {
        setLoading(false); // 🔥 selalu jalan
     }
    };

      fetchUsers();
      }, []);

      // Higlight search 
  function highlightText(text, keyword) {
    if (!keyword) return text;

    const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`(${escaped})`, "gi");

    const parts = text.split(regex);

    return parts.map((part, index) =>
       part.toLowerCase() === keyword.toLowerCase() ? (
        <mark key={index}>{part}</mark>
        ) : (
            part
          )
        );
}
return (
<div className="container">
    <div className="header">
      <h1>Users List</h1>
    </div>
<button onClick={() => setDarkMode(!darkMode)}>
  {darkMode ? "☀️ Light" : "🌙 Dark"}
</button>
    <input
      type="text"
      placeholder="Search user..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="search-input"
    />

    {/* 🔥 Skeleton */}
    {loading && (
      <div className="user-list">
        {[...Array(5)].map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    )}

    {/* 🔥 Error */}
    {!loading && error && (
      <p style={{ color: "red" }}>{error}</p>
    )}

    {/* 🔥 Empty */}
    {!loading && !error && filteredUsers.length === 0 && (
      <p className="empty-text">User tidak ditemukan</p>
    )}

    {/* 🔥 Data */}
    {!loading && !error && filteredUsers.length > 0 && (
      <ul className="user-list">
        {filteredUsers.map((user) => (
          <li key={user.id} className="user-card">
            <div className="user-top">
              <div className="avatar">
                {user.name.charAt(0)}
              </div>

              <div className="user-info">
                <h3 className="user-name">
                  {highlightText(user.name, search)}
                  </h3>
                <p className="user-email">
                  {highlightText(user.email, search)}
                </p>
              </div>
            </div>
            <p className="user-company">
              {user.company.name}
            </p>
          </li>
        ))}
      </ul>
    )}
  </div>
  );
  }

function SkeletonCard() {
  return (
    <div className="user-card skeleton">
      <div className="user-top">
        <div className="avatar skeleton-box"></div>

        <div className="user-info">
          <div className="skeleton-text short"></div>
          <div className="skeleton-text long"></div>
        </div>
      </div>

      <div className="skeleton-text medium"></div>
    </div>
  );
}