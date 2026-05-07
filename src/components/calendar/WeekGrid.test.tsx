import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { WeekGrid } from "./WeekGrid";
import { describe, it, expect, beforeEach } from "vitest";
import { axe } from "vitest-axe";

const mockEvents = [
  {
    id: "1",
    title: "Team Meeting",
    startHour: 9,
    endHour: 11,
    date: "2026-05-04",
  },
];
const mockCurrentDate = new Date("2026-05-06");

describe("WeekGrid", () => {
  beforeEach(() => {
    render(<WeekGrid currentDate={mockCurrentDate} events={mockEvents} />);
  });

  it("renders week headers", () => {
    expect(screen.getByText(/Mon/i)).toBeInTheDocument();
    expect(screen.getByText(/Tue/i)).toBeInTheDocument();
  });

  it("renders events", () => {
    expect(screen.getByText("Team Meeting")).toBeInTheDocument();
  });

  it("toggles collapsed hour blocks", async () => {
    const user = userEvent.setup();

    const collapsedRowHeaders = screen.getAllByRole("button", {
      name: /Expand empty hours/i,
    });
    expect(collapsedRowHeaders[0]).toHaveAttribute("aria-expanded", "false");

    await user.click(collapsedRowHeaders[0]);

    const expandedRowHeaders = screen.getAllByRole("button", {
      name: /Collapse empty hours/i,
    });

    expect(expandedRowHeaders[0]).toHaveAttribute("aria-expanded", "true");
  });
});

describe("WeekGrid accessibility", () => {
  it("has no accessibility violations", async () => {
    const { container } = render(
      <WeekGrid currentDate={mockCurrentDate} events={mockEvents} />,
    );

    const results = await axe(container);

    expect(results).toHaveNoViolations();
  });

  it("supports keyboard navigation", async () => {
    const user = userEvent.setup();

    render(<WeekGrid currentDate={mockCurrentDate} events={mockEvents} />);

    await user.tab();

    const collapsedRowHeaders = screen.getAllByRole("button", {
      name: /Expand empty hours/i,
    });

    expect(collapsedRowHeaders[0]).toHaveFocus();
  });
});
