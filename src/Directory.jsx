import { useContext, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { GroupContext } from "./GroupContext";
import { subjects, filterStudents } from "./studyData";
import Icon from "./Icon";

export function MemberButton({ student }) {
  const { ids, toggleMember } = useContext(GroupContext);
  const added = ids.includes(student.id);
  const label = added ? "Remove from group" : "Add to group";
  return (
    <button className={added ? "member added" : "member"} onClick={() => toggleMember(student.id)}
      aria-label={label + ": " + student.name} title={label}>
      <Icon name={added ? "minus" : "plus"} /> {added ? "Remove" : "Add to group"}
    </button>
  );
}

function Topics({ topics }) {
  return (
    <div className="topics">
      {topics.map(topic => <span key={topic} className={"tag tag-" + subjects.indexOf(topic)}>{topic}</span>)}
    </div>
  );
}

export function StudentCard({ student }) {
  const { id, name, email, portrait, topics } = student;
  const path = "/students/" + id;
  return (
    <article className="panel student">
      <div className="person">
        <img className="portrait" src={portrait} alt="" />
        <div>
          <h3><Link to={path}>{name}</Link></h3>
          <p>{email}</p>
        </div>
      </div>
      <Topics topics={topics} />
      <div className="actions">
        <Link to={path} className="text-link" aria-label={"View profile: " + name}>
          View profile <Icon name="right" />
        </Link>
        <MemberButton student={student} />
      </div>
    </article>
  );
}

export function Directory({ students, filters, setFilters }) {
  const { search, topic, list } = filters;
  const results = filterStudents(students, search, topic);

  useEffect(() => { document.title = "StudyCircle | Student directory"; }, []);

  function clearFilters() {
    setFilters({ ...filters, search: "", topic: "" });
  }

  return (
    <>
      <section className="hero">
        <div className="intro">
          <h1>Student directory</h1>
          <p>Find classmates by topic and build your study group.</p>
          <div className="filters">
            <div className="search">
              <Icon name="search" />
              <input aria-label="Search students" placeholder="Search by name, username or email"
                value={search} onChange={e => setFilters({ ...filters, search: e.target.value })} />
              {search && <button aria-label="Clear search" onClick={() => setFilters({ ...filters, search: "" })}>
                <Icon name="close" /></button>}
            </div>
            <div className="select-box">
              <select aria-label="Filter by topic" value={topic}
                onChange={e => setFilters({ ...filters, topic: e.target.value })}>
                <option value="">All topics</option>
                {subjects.map(subject => <option key={subject}>{subject}</option>)}
              </select>
            </div>
          </div>
        </div>
        <img className="art" src="/books.svg" alt="" />
      </section>
      <div className="toolbar">
        <h2 aria-live="polite">{search || topic ? "Results" : "All students"} <span className="count">{results.length}</span></h2>
        {(search || topic) && <button className="text-link" onClick={clearFilters}>Reset filters</button>}
        <div className="views">
          <button aria-label="Grid view" title="Grid view" aria-pressed={!list}
            onClick={() => setFilters({ ...filters, list: false })}><Icon name="grid" /></button>
          <button aria-label="List view" title="List view" aria-pressed={list}
            onClick={() => setFilters({ ...filters, list: true })}><Icon name="list" /></button>
        </div>
      </div>
      {results.length === 0 ? (
        <div className="panel message">
          <h2>{students.length ? "No matching students" : "No students available"}</h2>
          <p>{students.length ? "Try a different name or choose another topic." : "The directory returned no student records."}</p>
        </div>
      ) : (
        <div className={list ? "cards rows" : "cards"}>
          {results.map(student => <StudentCard key={student.id} student={student} />)}
        </div>
      )}
    </>
  );
}

export function Profile({ students }) {
  const { id } = useParams();
  const student = students.find(item => String(item.id) === id);
  useEffect(() => {
    document.title = student ? "StudyCircle | " + student.name : "StudyCircle | Student not found";
  }, [student]);

  if (!student) return <Missing title="Student not found" />;

  const { name, portrait, username, email, address, time, topics } = student;
  return (
    <div className="profile-page">
      <Link className="text-link" to="/"><Icon name="left" /> Back to directory</Link>
      <article className="panel profile">
        <div className="profile-top">
          <img className="portrait" src={portrait} alt="" />
          <div><h1>{name}</h1><p>@{username}</p></div>
        </div>
        <div className="profile-body">
          <h2>Study topics</h2>
          <Topics topics={topics} />
          <dl>
            <div><dt><Icon name="clock" /> Preferred time</dt><dd>{time}</dd></div>
            <div><dt><Icon name="mail" /> Email</dt><dd>{email}</dd></div>
            <div><dt><Icon name="pin" /> City</dt><dd>{address.city}</dd></div>
          </dl>
          <div className="actions">
            <MemberButton student={student} />
            <Link className="text-link" to="/group">My group <Icon name="right" /></Link>
          </div>
        </div>
      </article>
    </div>
  );
}

export function Missing({ title = "Page not found" }) {
  return (
    <div className="panel message">
      <h1>{title}</h1>
      <p>Check the address or go back to the student directory.</p>
      <Link className="primary" to="/">Browse students</Link>
    </div>
  );
}
