import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { GroupContext } from "./GroupContext";
import { StudentCard } from "./Directory";
import { times } from "./studyData";
import Icon from "./Icon";

function SessionForm({ members }) {
  const { plan, savePlan } = useContext(GroupContext);
  const [editing, setEditing] = useState(!plan);
  const [title, setTitle] = useState(plan ? plan.title : "");
  const [time, setTime] = useState(plan ? plan.time : times[0]);
  const [error, setError] = useState("");

  const matches = members.filter(student => student.time === time);

  function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim()) {
      setError("Enter a topic for this session.");
      return;
    }
    savePlan({ title: title.trim(), time });
    setTitle(title.trim());
    setError("");
    setEditing(false);
  }

  function cancelEdit() {
    setTitle(plan.title);
    setTime(plan.time);
    setError("");
    setEditing(false);
  }

  function clearPlan() {
    savePlan(null);
    setTitle("");
    setTime(times[0]);
    setEditing(true);
  }

  return (
    <section className="panel session">
      {editing ? (
        <form onSubmit={handleSubmit}>
          <h2>{plan ? "Edit session" : "Plan a study session"}</h2>
          <div className="fields">
            <label>Session topic
              <input placeholder="e.g. React revision" value={title} maxLength={70}
                onChange={e => { setTitle(e.target.value); setError(""); }} />
            </label>
            <label>Study time
              <select value={time} onChange={e => setTime(e.target.value)}>
                {times.map(item => <option key={item}>{item}</option>)}
              </select>
            </label>
            <button className="primary" type="submit">Save plan</button>
            {plan && <button type="button" className="text-link" onClick={cancelEdit}>Cancel</button>}
          </div>
          {error && <p role="alert" className="warning">{error}</p>}
        </form>
      ) : (
        <div className="saved">
          <div><h2>{plan.title}</h2><p><Icon name="clock" /> {plan.time}</p></div>
          <button className="primary" onClick={() => setEditing(true)}>Edit plan</button>
          <button className="text-link" onClick={clearPlan}>Clear plan</button>
        </div>
      )}
      {members.length > 0 && <p aria-live="polite" className="match">
        {matches.length} of {members.length} {members.length === 1 ? "member prefers" : "members prefer"} this time.
        {matches.length > 0 && " " + matches.map(student => student.name).join(", ")}
      </p>}
    </section>
  );
}

export default function Group({ students }) {
  const { ids, plan } = useContext(GroupContext);
  const members = students.filter(student => ids.includes(student.id));
  useEffect(() => { document.title = "StudyCircle | My group"; }, []);

  return (
    <>
      <div className="group-heading">
        <h1>My study group</h1>
        <p>Your group and plan stay in this browser. No invitations are sent.</p>
      </div>
      {(members.length > 0 || plan) && <SessionForm members={members} />}
      <div className="toolbar">
        <h2>Members <span className="count">{members.length}</span></h2>
        {members.length > 0 && <Link className="text-link" to="/"><Icon name="plus" /> Find classmates</Link>}
      </div>
      {members.length === 0 ? (
        <div className="panel message">
          <Icon name="people" />
          <h2>Start your group</h2>
          <p>Add classmates from the directory, then choose a topic and study time.</p>
          <Link to="/" className="primary">Browse students <Icon name="right" /></Link>
        </div>
      ) : (
        <div className="cards">
          {members.map(student => <StudentCard key={student.id} student={student} />)}
        </div>
      )}
    </>
  );
}
