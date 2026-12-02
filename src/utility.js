export const week = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export const months = [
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

export const convertDate = (date) => {
  const newDate = new Date(date);
  const newDay = newDate.getDate();
  const newMonth = newDate.getMonth();
  const newYear = newDate.getFullYear();

  return `${months[newMonth]} ${newDay} ${newYear}`;
};
