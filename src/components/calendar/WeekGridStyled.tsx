import styled from "@emotion/styled";
import { BORDER_WIDTH } from "./utils/constants.ts";

const borderStyle = `${BORDER_WIDTH}px solid lightgray`;
export const CalendarGrid = styled.div`
  display: grid;
  grid-template-columns: 80px repeat(7, 1fr);
`;

export const HeaderItem = styled.div(() => ({
  padding: 8,
  borderBottom: borderStyle,
  fontWeight: "bold",
  textAlign: "center" as const,
}));

type HourColumnItemProps = {
  hasEvents: boolean;
  collapsed: boolean;
};

export const HourLabel = styled.div<HourColumnItemProps>((props) => ({
  borderTop: borderStyle,
  fontSize: 14,
  cursor: props.hasEvents ? "default" : "pointer",
  background: !props.hasEvents && props.collapsed ? "lightgray" : "white",
}));

type CalendarItemProps = {
  blockHeight: number;
};

export const CalendarCell = styled.div<CalendarItemProps>((props) => ({
  border: borderStyle,
  height: props.blockHeight + 2 * BORDER_WIDTH,
}));

type EventItemProps = {
  isStart: boolean;
  isEnd: boolean;
};

export const EventItem = styled.div<EventItemProps>((props) => ({
  background: "darkslateblue",
  borderRadius: `${props.isStart ? "5px 5px" : "0 0"} ${props.isEnd ? "5px 5px" : "0 0"}`,
  fontSize: 14,
  margin: `${props.isStart ? "2px" : "0"} 2px ${props.isEnd ? "2px" : "0"} 2px `,
  height: "stretch",
}));

export const EventTitle = styled.span(() => ({
  color: "white",
  fontSize: 14,
  padding: 10,
}));
