import type { Appointment } from "../../../mock/mockApi.ts";

type EventsByDate = {
  [date: string]: Appointment;
};

type HourBlock = {
  start: number;
  end: number;
  eventsByDate: EventsByDate | null;
};

export const buildHourBlocks = (events: Appointment[]): HourBlock[] => {
  const eventsAtHour = (hour: number) =>
    events.filter((e) => hour >= e.startHour && hour < e.endHour);

  const blocks: HourBlock[] = [];

  let currentEmptyBlock: HourBlock | null = null;

  for (let h = 0; h < 24; h++) {
    const events = eventsAtHour(h);

    if (events.length > 0) {
      if (currentEmptyBlock) {
        blocks.push(currentEmptyBlock);
        currentEmptyBlock = null;
      }

      blocks.push({
        start: h,
        end: h + 1,
        eventsByDate: events.reduce((acc, event) => {
          acc[event.date] = event;
          return acc;
        }, {} as EventsByDate),
      });
    } else {
      if (!currentEmptyBlock) {
        currentEmptyBlock = {
          start: h,
          end: h + 1,
          eventsByDate: null,
        };
      } else {
        currentEmptyBlock.end = h + 1;
      }
    }
  }

  if (currentEmptyBlock) {
    blocks.push(currentEmptyBlock);
  }

  return blocks;
};
