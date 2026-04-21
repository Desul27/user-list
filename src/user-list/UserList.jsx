import { useState, useEffect } from "react"
import styles from "./UserList.module.css";
import { useDebounce } from "./useDebounce";

export default function UserList(){
  const[users, setUsers] = useState([])
  const[loading, setLoading] = useState(true)
  const[error, setError] = useState(null)
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 300);
  
  const [darkMode, setDarkMode] = useState(() => {
  return localStorage.getItem("theme") === "dark";
});// INIT state function simpan state di localStorage

  useEffect(() => {
  const saved = localStorage.getItem("theme");
  if (saved === "dark") setDarkMode(true);
}, []);


useEffect(() => {
  if (darkMode) {
    document.documentElement.classList.add("dark");
    localStorage.setItem("theme", "dark");
  } else {
    document.documentElement.classList.remove("dark");
    localStorage.setItem("theme", "light");
  }
}, [darkMode]);

 const filteredUsers = users.filter((user) =>
  user.name?.toLowerCase().includes(debouncedSearch.toLowerCase())
);

const messageClass = `${styles.message} ${styles[status] || ""}`
 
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
<div className={styles.container}>
    <div className={styles.header}>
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
      className={styles["search-input"]}
    />

    {/* 🔥 Skeleton */}
    {loading && (
      <div className={styles["user-list"]}>
        {[...Array(5)].map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    )}

    {/* 🔥 Error */}
    {!loading && error && (
      <p style={{ color: "red" }}>{error}</p>
    )}
{/* <p className={messageClass}></p> */}
    {/* 🔥 Empty */}
    {!loading && !error && filteredUsers.length === 0 && (
      <p className={styles["empty-text"]}>User tidak ditemukan</p>
    )}

    {/* 🔥 Data */}
    {!loading && !error && filteredUsers.length > 0 && (
      <ul className={styles["user-list"]}>
        {filteredUsers.map((user) => (
          <li key={user.id} className={styles["user-card"]}>
            <div className={styles["user-top"]}>
              <div className={styles.avatar}>
                {user.name.charAt(0)}
              </div>

              <div className={styles["user-info"]}>
                <h3 className={styles["user-name"]}>
                  {highlightText(user.name, search)}
                  </h3>
                <p className={styles["user-email"]}>
                  {highlightText(user.email, search)}
                </p>
              </div>
            </div>
            <p className={styles["user-company"]}>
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
    <div className={`${styles["user-card"]} ${styles.skeleton}`}>
      <div className={styles["user-top"]}>
        <div className={`${styles.avatar} ${styles["skeleton-box"]}`}></div>

        <div className={styles["user-info"]}>
          <div className={`${styles["skeleton-text"]} ${styles.short}`}></div>
          <div className={`${styles["skeleton-text"]} ${styles.long}`}></div>
        </div>
      </div>

      <div className={`${styles["skeleton-text"]} ${styles.medium}`}></div>
    </div>
  );
}