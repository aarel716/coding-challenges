import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import App from "./App";

it("shows all tasks initially", () => {
  render(<App />);
  expect(screen.getAllByRole("listitem")).toHaveLength(4);
  expect(screen.getByRole("button", { name: "All" })).toHaveAttribute("aria-pressed", "true");
});

it("moves a newly completed task from Open to Completed", async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.click(screen.getByRole("button", { name: "Open" }));
  expect(screen.queryByText(/Check radio/)).not.toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: "Complete Inspect vehicle" }));
  expect(screen.queryByText(/Inspect vehicle/)).not.toBeInTheDocument();

  await user.click(screen.getByRole("button", { name: "Completed" }));
  expect(screen.getByText(/Inspect vehicle/)).toBeInTheDocument();
  expect(screen.getByText(/Check radio/)).toBeInTheDocument();
  expect(screen.queryByText(/Update roster/)).not.toBeInTheDocument();
});
