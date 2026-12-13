// Small helpers that turn presentation-free JSON into this UX's shapes.

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

// "Cut by **65%**" -> [{ text: "Cut by " }, { text: "65%", highlight: true }]
export const toSegments = (markdown = "") =>
  markdown
    .split("**")
    .map((text, index) => (index % 2 === 1 ? { text, highlight: true } : { text }))
    .filter((segment) => segment.text !== "");

// "2022-02" -> "February 2022", "2018" -> "2018", null -> "Present"
export const formatDate = (value) => {
  if (!value) return "Present";
  const [year, month] = value.split("-");
  return month ? `${MONTHS[Number(month) - 1]} ${year}` : year;
};

export const isForChannel = (item, channel) => !item.channels || item.channels.includes(channel);

// Applies variants[channel] on top of the base fields.
export const forChannel = (item, channel) => ({ ...item, ...(item.variants?.[channel] ?? {}) });

export const visibleItems = (items = [], channel) =>
  items.filter((item) => isForChannel(item, channel)).map((item) => forChannel(item, channel));
