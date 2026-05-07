import React from "react";
import { format, startOfWeek, endOfWeek, eachDayOfInterval } from "date-fns";
import type { Appointment } from "../../mock/mockApi.ts";
import { buildHourBlocks } from "./utils/hourBlock.ts";
import {
  CalendarGrid,
  HourLabel,
  HeaderItem,
  CalendarCell,
  EventItem,
  EventTitle,
} from "./WeekGridStyled.tsx";
import { COLLAPSED_HOUR_HEIGHT, OPEN_HOUR_HEIGHT } from "./utils/constants.ts";
import { formatHour } from "./utils/formatter";

interface WeekGridProps {
  currentDate: Date;
  events: Appointment[];
}

export const WeekGrid = ({ currentDate, events }: WeekGridProps) => {
  const start = startOfWeek(currentDate, { weekStartsOn: 1 });
  const end = endOfWeek(currentDate, { weekStartsOn: 1 });
  const weekDays = eachDayOfInterval({ start, end });

  const blocks = React.useMemo(() => buildHourBlocks(events), [events]);
  const [collapsedBlocks, setCollapsedBlocks] = React.useState<Set<number>>(
    () => new Set(),
  );

  React.useEffect(() => {
    const collapsed = new Set<number>();

    blocks.forEach((block, i) => {
      const hasEvents = block.eventsByDate !== null;
      if (!hasEvents) collapsed.add(i);
    });

    setCollapsedBlocks(collapsed);
  }, []);

  const toggleBlock = (index: number) => {
    setCollapsedBlocks((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  return (
    <CalendarGrid>
      <div />
      {weekDays.map((day) => (
        <HeaderItem key={day.toISOString()}>{format(day, "EEE dd")}</HeaderItem>
      ))}

      {blocks.map((block, blockIndex) => {
        const collapsed = collapsedBlocks.has(blockIndex);
        const hasEvents = block.eventsByDate !== null;

        const hourBlockProps = (hour: number) => ({
          tabIndex: 0,
          role: hasEvents ? "none" : "button",
          "aria-expanded": hasEvents ? undefined : !collapsed,
          "aria-label": hasEvents
            ? undefined
            : collapsed
              ? `Expand empty hours from ${formatHour(block.start)} to ${formatHour(block.end)}`
              : `${formatHour(hour)}, Collapse empty hours from ${formatHour(block.start)} to ${formatHour(block.end)}}`,
          hasEvents,
          collapsed,
          onClick: () => !hasEvents && toggleBlock(blockIndex),
          onKeyDown: (e: React.KeyboardEvent) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              if (!hasEvents) toggleBlock(blockIndex);
            }
          },
        });

        if (collapsed) {
          return (
            <React.Fragment key={blockIndex}>
              <HourLabel {...hourBlockProps(block.start)}>
                {formatHour(block.start)}
                {!hasEvents && ` ▶ (${block.end - block.start}h)`}
              </HourLabel>

              {weekDays.map((day) => (
                <CalendarCell
                  key={day.toISOString() + blockIndex}
                  blockHeight={COLLAPSED_HOUR_HEIGHT}
                />
              ))}
            </React.Fragment>
          );
        }

        return Array.from({ length: block.end - block.start }, (_, i) => {
          const hour = block.start + i;

          return (
            <React.Fragment key={`${blockIndex}-${hour}`}>
              <HourLabel {...hourBlockProps(hour)}>
                {formatHour(hour)}
                {!hasEvents && i === 0 && " ▼"}
              </HourLabel>

              {weekDays.map((day) => {
                const formattedDate = format(day, "yyyy-MM-dd");
                const event = block.eventsByDate
                  ? block.eventsByDate[formattedDate]
                  : null;

                if (!event) {
                  return (
                    <CalendarCell
                      key={day.toISOString() + hour}
                      blockHeight={OPEN_HOUR_HEIGHT}
                    />
                  );
                }

                const isStart = event.startHour === hour;
                const isEnd = event.endHour === hour + 1;

                return (
                  <CalendarCell
                    key={day.toISOString() + hour}
                    blockHeight={OPEN_HOUR_HEIGHT}
                  >
                    <EventItem isStart={isStart} isEnd={isEnd}>
                      {isStart && (
                        <EventTitle
                          role="button"
                          tabIndex={0}
                          aria-label={`${event.title} (${formatHour(event.startHour)} - ${formatHour(event.endHour)})`}
                        >
                          {event.title}
                        </EventTitle>
                      )}
                    </EventItem>
                  </CalendarCell>
                );
              })}
            </React.Fragment>
          );
        });
      })}
    </CalendarGrid>
  );
};
