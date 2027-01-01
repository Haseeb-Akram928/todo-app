import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import App from "./App";

let user;

beforeEach(() => {
  user = userEvent.setup();
});

const newTodo = () => screen.getByRole("textbox", { name: "New todo" });
const button = (name) => screen.getByRole("button", { name });
const checkbox = (task) =>
  screen.getByRole("checkbox", { name: `Complete ${task}` });

async function addTasks(...tasks) {
  for (const task of tasks) {
    await user.type(newTodo(), `${task}{Enter}`);
  }
}

describe("tasks", () => {
  it("adds a task and clears the input", async () => {
    render(<App />);
    await addTasks("Buy milk");

    expect(screen.getByText("Buy milk")).toBeInTheDocument();
    expect(newTodo()).toHaveValue("");
  });

  it("trims the text and ignores a blank task", async () => {
    render(<App />);
    await addTasks("   ");
    expect(screen.queryByRole("checkbox")).not.toBeInTheDocument();

    await user.clear(newTodo());
    await addTasks("  Buy milk  ");
    // getByText ignores surrounding spaces, so compare the exact text
    expect(screen.getByText("Buy milk").textContent).toBe("Buy milk");
  });

  it("does not add a task while an IME composition is confirmed", async () => {
    render(<App />);
    await user.type(newTodo(), "にほん");

    fireEvent.keyDown(newTodo(), { key: "Enter", isComposing: true });
    expect(screen.queryByRole("checkbox")).not.toBeInTheDocument();

    fireEvent.keyDown(newTodo(), { key: "Enter" });
    expect(screen.getByText("にほん")).toBeInTheDocument();
  });

  it("completes and deletes a task with the keyboard only", async () => {
    render(<App />);
    await addTasks("Buy milk");

    await user.tab();
    expect(checkbox("Buy milk")).toHaveFocus();
    expect(checkbox("Buy milk")).not.toBeChecked();
    await user.keyboard(" ");
    expect(checkbox("Buy milk")).toBeChecked();

    await user.tab();
    expect(button("Delete Buy milk")).toHaveFocus();
    await user.keyboard("{Enter}");
    expect(screen.queryByText("Buy milk")).not.toBeInTheDocument();
  });

  it("clears only the completed tasks", async () => {
    render(<App />);
    await addTasks("Buy milk", "Walk the dog");
    expect(button(/^clear/i)).toBeDisabled();

    await user.click(checkbox("Buy milk"));
    await user.click(button(/^clear/i));

    expect(screen.queryByText("Buy milk")).not.toBeInTheDocument();
    expect(screen.getByText("Walk the dog")).toBeInTheDocument();
  });
});

describe("filters", () => {
  it("counts the tasks that are left", async () => {
    render(<App />);
    await addTasks("Buy milk", "Walk the dog");
    expect(screen.getByText("2 items left")).toBeInTheDocument();

    await user.click(checkbox("Buy milk"));
    expect(screen.getByText("1 item left")).toBeInTheDocument();

    await user.click(checkbox("Walk the dog"));
    expect(screen.getByText("0 items left")).toBeInTheDocument();
  });

  it("shows the matching tasks and marks the selected filter", async () => {
    render(<App />);
    await addTasks("Buy milk", "Walk the dog");
    await user.click(checkbox("Buy milk"));
    expect(button("All")).toHaveAttribute("aria-pressed", "true");

    await user.click(button("Active"));
    expect(screen.queryByText("Buy milk")).not.toBeInTheDocument();
    expect(screen.getByText("Walk the dog")).toBeInTheDocument();
    expect(button("Active")).toHaveAttribute("aria-pressed", "true");
    expect(button("All")).toHaveAttribute("aria-pressed", "false");

    await user.click(button("Completed"));
    expect(screen.getByText("Buy milk")).toBeInTheDocument();
    expect(screen.queryByText("Walk the dog")).not.toBeInTheDocument();
  });

  it("keeps the filters available when no task matches", async () => {
    render(<App />);
    await addTasks("Buy milk");

    await user.click(button("Completed"));
    expect(button("All")).toBeInTheDocument();
    expect(screen.getByText("No completed tasks")).toBeInTheDocument();

    await user.click(button("All"));
    expect(screen.getByText("Buy milk")).toBeInTheDocument();
    expect(screen.queryByText(/^No .* tasks$/)).not.toBeInTheDocument();
  });

  it("hides the whole list when there are no tasks at all", () => {
    render(<App />);
    expect(screen.queryByRole("button", { name: "All" })).toBeNull();
    expect(screen.queryByText(/^No .* tasks$/)).toBeNull();
  });
});

describe("theme", () => {
  it("switches between light and dark mode", async () => {
    render(<App />);
    expect(document.body).not.toHaveClass("dark");

    await user.click(button("Switch to dark mode"));
    expect(document.body).toHaveClass("dark");

    await user.click(button("Switch to light mode"));
    expect(document.body).not.toHaveClass("dark");
  });
});
