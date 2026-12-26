// The API supplies contact details. These study preferences are sample data.
export const subjects = ["React", "JavaScript", "HTML", "CSS", "Node.js", "APIs"];
export const times = ["Weekday mornings", "Weekday evenings", "Weekend mornings", "Weekend evenings"];

const preferences = [
  { id: 1, topics: ["React", "JavaScript"], time: "Weekday evenings" },
  { id: 2, topics: ["HTML", "CSS"], time: "Weekend mornings" },
  { id: 3, topics: ["Node.js", "APIs"], time: "Weekday mornings" },
  { id: 4, topics: ["CSS", "React"], time: "Weekday evenings" },
  { id: 5, topics: ["JavaScript", "APIs"], time: "Weekend evenings" },
  { id: 6, topics: ["Node.js", "JavaScript"], time: "Weekend mornings" },
  { id: 7, topics: ["HTML", "React"], time: "Weekend evenings" },
  { id: 8, topics: ["CSS", "JavaScript"], time: "Weekday mornings" },
  { id: 9, topics: ["APIs", "React"], time: "Weekend mornings" },
  { id: 10, topics: ["HTML", "Node.js"], time: "Weekday evenings" }
];

export function addPreferences(user) {
  const match = preferences.find(item => item.id === user.id);
  if (match) return { ...user, ...match, portrait: "/portraits/" + user.id + ".svg" };
  return { ...user, topics: [], time: "No preference", portrait: "/mark.svg" };
}

export function filterStudents(students, search, topic) {
  const word = search.trim().toLowerCase();
  return students.filter(({ name, username, email, topics }) => {
    const matchesText = name.toLowerCase().includes(word) ||
      username.toLowerCase().includes(word) || email.toLowerCase().includes(word);
    const matchesTopic = topic === "" || topics.includes(topic);
    return matchesText && matchesTopic;
  });
}
