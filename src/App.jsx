import { useContext, useEffect, useState } from "react";
import { Link, NavLink, Route, Routes } from "react-router-dom";
import { GroupContext } from "./GroupContext";
import { addPreferences } from "./studyData";
import { Directory, Profile, Missing } from "./Directory";
import Group from "./Group";
import Icon from "./Icon";

const usersUrl = "https://jsonplaceholder.typicode.com/users";

function Header({ dark, onTheme }) {
  const { ids } = useContext(GroupContext);
  const themeLabel = dark ? "Switch to light mode" : "Switch to dark mode";
  return (
    <header>
      <div className="wrap header-inner">
        <Link to="/" className="brand"><img src="/mark.svg" alt="" />StudyCircle</Link>
        <nav aria-label="Main">
          <NavLink to="/" end><Icon name="directory" /> Directory</NavLink>
          <NavLink to="/group"><Icon name="people" /> My group <span className="count">{ids.length}</span></NavLink>
        </nav>
        <button className="theme" aria-label={themeLabel} title={themeLabel} onClick={onTheme}>
          <Icon name={dark ? "sun" : "moon"} />
        </button>
      </div>
    </header>
  );
}

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [dark, setDark] = useState(false);
  const [filters, setFilters] = useState({ search: "", topic: "", list: false });
  const [ids, setIds] = useState([]);
  const [plan, setPlan] = useState(null);
  const [storageWarning, setStorageWarning] = useState(false);

  async function loadStudents() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(usersUrl);
      if (!response.ok) throw new Error("Request failed");
      const users = await response.json();
      setStudents(users.map(addPreferences));
    } catch {
      setError("Could not load the directory. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStudents();
    try {
      if (localStorage.studyCircle) {
        const saved = JSON.parse(localStorage.studyCircle);
        setIds(saved.ids.filter(id => typeof id === "number"));
        if (saved.plan && typeof saved.plan.title === "string" && typeof saved.plan.time === "string") {
          setPlan(saved.plan);
        }
      }
    } catch {
      setStorageWarning(true);
    }
  }, []);

  // Store just the group choices in this browser. The API is read-only.
  function saveGroup(nextIds, nextPlan) {
    setIds(nextIds);
    setPlan(nextPlan);
    try {
      localStorage.studyCircle = JSON.stringify({ ids: nextIds, plan: nextPlan });
      setStorageWarning(false);
    } catch {
      setStorageWarning(true);
    }
  }

  function toggleMember(id) {
    const nextIds = ids.includes(id) ? ids.filter(item => item !== id) : [...ids, id];
    saveGroup(nextIds, plan);
  }

  function savePlan(nextPlan) {
    saveGroup(ids, nextPlan);
  }

  return (
    <GroupContext.Provider value={{ ids, toggleMember, plan, savePlan }}>
      <div className={dark ? "app dark" : "app"}>
        <Header dark={dark} onTheme={() => setDark(!dark)} />
        <main className="wrap">
          {storageWarning && <p className="warning" role="alert">Browser storage is unavailable. Changes may be lost when you reload.</p>}
          {loading ? (
            <div className="panel message" role="status">Loading students…</div>
          ) : error ? (
            <div className="panel message" role="alert">
              <h1>Directory unavailable</h1><p>{error}</p>
              <button className="primary" onClick={loadStudents}>Try again</button>
            </div>
          ) : (
            <Routes>
              <Route path="/" element={<Directory students={students} filters={filters} setFilters={setFilters} />} />
              <Route path="/students/:id" element={<Profile students={students} />} />
              <Route path="/group" element={<Group students={students} />} />
              <Route path="*" element={<Missing />} />
            </Routes>
          )}
        </main>
        <footer className="wrap">Demo directory with sample profiles from JSONPlaceholder. Study preferences are fictional.</footer>
      </div>
    </GroupContext.Provider>
  );
}

export default App;
