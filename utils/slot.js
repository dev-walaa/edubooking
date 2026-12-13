const DAY_START = 8;      // first slot starts at 08:00
const DAY_END = 16;       // last slot ends at 16:00
const SLOT_MINUTES = 60;  // each slot is 1 hour

const toTime = (minutes) =>
  `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

export function allSlots() {
  const slots = [];
  for (let m = DAY_START * 60; m + SLOT_MINUTES <= DAY_END * 60; m += SLOT_MINUTES) {
    slots.push({ start: toTime(m), end: toTime(m + SLOT_MINUTES) });
  }
  return slots;
}

export function findSlot(value) {
  const [start, end] = String(value || "").split("-");
  return allSlots().find((s) => s.start === start && s.end === end) || null;
}