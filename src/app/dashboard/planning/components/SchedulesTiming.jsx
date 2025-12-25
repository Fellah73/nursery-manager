const getSlotsStartTimes = (nurseryConfig) => {
  let startTimes = [];
  // opening time + breakfast_duration
  const firstSlotStart =
    timeToMinutes(nurseryConfig.openingTime) +
    (nurseryConfig.breakfastDuration || 0) +
    nurseryConfig.slotInterval;

  let nextStart = firstSlotStart;
  for (let i = 1; i <= nurseryConfig.slotsPerDay; i++) {
    const middleSlotPosition =
      Math.floor(
        nurseryConfig.slotsPerDay % 2 === 0
          ? nurseryConfig.slotsPerDay / 2
          : nurseryConfig.slotsPerDay / 2 + 1
      ) + 1;
    // put the breakfast break after the first slot
    if (i === middleSlotPosition) {
      // lunch break + interval
      nextStart += nurseryConfig.lunchDuration + nurseryConfig.slotInterval;

      // add nap duration + interval
      nextStart += nurseryConfig.napDuration + nurseryConfig.slotInterval;
    }

    // push the next start time of the slot
    startTimes.push(nextStart);

    // increment by the slot duration
    nextStart += nurseryConfig.slotDuration + nurseryConfig.slotInterval;
  }

  // convert the minutes to HH:mm format
  const formattedStartTimes = startTimes.map((minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
  });

  return formattedStartTimes;
};

const timeToMinutes = (time) => {
  if (!time) return 0;
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

const formattedTimes = (minutes) => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
};

export const generateSlotTimeRanges = (nurserySettings) => {
  let slotsTimesRange = [];
  const timeSlots = getSlotsStartTimes(nurserySettings);

  for (let i = 0; i < nurserySettings.slotsPerDay; i++) {
    const middleSlotPosition =
      Math.floor(
        nurserySettings.slotsPerDay % 2 === 0
          ? nurserySettings.slotsPerDay / 2
          : nurserySettings.slotsPerDay / 2 + 1
      ) + 1;

    const startTime = timeSlots[i];

    const endTime = timeToMinutes(startTime) + nurserySettings.slotDuration;

    const formattedEndTime = formattedTimes(endTime);

    slotsTimesRange.push({
      slot:
        middleSlotPosition === i + 1
          ? i + 2
          : i + 1 > middleSlotPosition
          ? i + 2
          : i + 1,
      startTime,
      endTime: formattedEndTime,
    });
  }

  return slotsTimesRange;
};

export const SchedulePDFTimeSlots = (nurserySettings) => {
  const timeSlots =  generateSlotTimeRanges(nurserySettings);
  let formatedTimeSlots = [];
  timeSlots.forEach((slot) => {
    formatedTimeSlots.push(`${slot.startTime}-${slot.endTime}`);
  });

  return formatedTimeSlots;
}
