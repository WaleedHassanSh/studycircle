// Small line icons used by buttons, labels and links.
const paths = {
  directory: "M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5z M3 7h4m-4 5h4m-4 5h4 M15 9a2 2 0 1 1-4 0 2 2 0 1 1 4 0 M9.5 16c0-3.6 7-3.6 7 0",
  people: "M14 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M2 20c0-7.5 15-7.5 15 0 M17 4.5a3.6 3.6 0 0 1 0 7 M18 15c2.7.5 4 2.2 4 5",
  moon: "M20.8 14.2a9.2 9.2 0 0 1-11-11A9.1 9.1 0 1 0 20.8 14.2Z",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0 M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5",
  search: "M17.5 10.3a7.2 7.2 0 1 1-14.4 0 7.2 7.2 0 1 1 14.4 0 M15.5 15.5 21 21",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  list: "M3 5.5h2m4 0h12M3 12h2m4 0h12M3 18.5h2m4 0h12",
  plus: "M5 12h14M12 5v14",
  minus: "M5 12h14",
  close: "M6 6l12 12M6 18 18 6",
  left: "M20 12H4m7-7-7 7 7 7",
  right: "M4 12h16m-7-7 7 7-7 7",
  clock: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M12 7v5l3 2",
  mail: "M4 4.5h16a1.5 1.5 0 0 1 1.5 1.5v12a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 18V6A1.5 1.5 0 0 1 4 4.5 M3 6l9 7 9-7",
  pin: "M19.3 9c0 5.5-7.3 12.5-7.3 12.5S4.7 14.5 4.7 9a7.3 7.3 0 1 1 14.6 0 M14.6 9a2.6 2.6 0 1 1-5.2 0 2.6 2.6 0 1 1 5.2 0"
};

export default function Icon({ name }) {
  return (
    <svg className="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}
