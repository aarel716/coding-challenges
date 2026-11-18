import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("Team Task Tracker", () => {
  it("shows the initial tasks with Show completed checked", () => {
    render(<App />);
    expect(screen.getByRole("checkbox", { name: "Show completed" })).toBeChecked();
    expect(screen.getAllByRole("listitem")).toHaveLength(4);
    for (const title of ["Inspect vehicle", "Check radio", "Refill medical bag", "Update roster"]) {
      expect(screen.getByText(title, { exact: false })).toBeInTheDocument();
    }
  });

  it("shows the initial incomplete count", () => {
    render(<App />);
    expect(screen.getByText("Incomplete tasks: 3")).toBeInTheDocument();
  });

  it("disables completion for a task already complete", () => {
    render(<App />);
    expect(screen.getByRole("button", { name: "Complete Check radio" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Complete Inspect vehicle" })).toBeEnabled();
  });
});
