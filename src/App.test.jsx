import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";

let user;

beforeEach(() => {
  localStorage.clear();
  user = userEvent.setup();
});

afterEach(() => {
  vi.restoreAllMocks();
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

  it("shows a new task after the last completed one is cleared", async () => {
    render(<App />);
    await addTasks("Buy milk");
    await user.click(checkbox("Buy milk"));
    await user.click(button("Completed"));
    await user.click(button(/^clear/i));
    await addTasks("Walk the dog");

    expect(screen.getByText("Walk the dog")).toBeInTheDocument();
    expect(button("All")).toHaveAttribute("aria-pressed", "true");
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

describe("saved data", () => {
  it("restores the tasks and the theme after a reload", async () => {
    const { unmount } = render(<App />);
    await addTasks("Buy milk", "Walk the dog");
    await user.click(checkbox("Buy milk"));
    await user.click(button("Switch to dark mode"));
    unmount();
    document.body.className = "";

    render(<App />);
    expect(checkbox("Buy milk")).toBeChecked();
    expect(checkbox("Walk the dog")).not.toBeChecked();
    expect(document.body).toHaveClass("dark");

    await user.click(button("Delete Buy milk"));
    expect(screen.queryByText("Buy milk")).not.toBeInTheDocument();
    expect(screen.getByText("Walk the dog")).toBeInTheDocument();
  });

  it.each(["{not json", "null", "42", '{"task":"Buy milk"}', ""])(
    "starts empty when the saved value is %j",
    async (value) => {
      localStorage.setItem("todo-app.tasks", value);
      localStorage.setItem("todo-app.theme", value);
      render(<App />);

      expect(screen.queryByRole("checkbox")).not.toBeInTheDocument();
      expect(document.body).not.toHaveClass("dark");
      await addTasks("Walk the dog");
      expect(checkbox("Walk the dog")).toBeInTheDocument();
    }
  );

  it("keeps the valid tasks and skips the broken ones", async () => {
    localStorage.setItem(
      "todo-app.tasks",
      JSON.stringify([
        null,
        "text",
        { id: 1, task: { nested: true }, isComplete: false },
        { id: 1, task: "No status" },
        { id: 1, task: "Buy milk", isComplete: false },
        { id: 1, task: "Walk the dog", isComplete: false },
      ])
    );
    render(<App />);
    expect(screen.getAllByRole("checkbox")).toHaveLength(2);

    await user.click(checkbox("Buy milk"));
    expect(checkbox("Walk the dog")).not.toBeChecked();
  });

  it("still works when localStorage is not available", async () => {
    vi.spyOn(globalThis, "localStorage", "get").mockImplementation(() => {
      throw new DOMException("Access denied", "SecurityError");
    });
    render(<App />);
    await addTasks("Buy milk");
    await user.click(button("Switch to dark mode"));

    expect(checkbox("Buy milk")).toBeInTheDocument();
    expect(document.body).toHaveClass("dark");
  });

  it("still works when the storage is full", async () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("Full", "QuotaExceededError");
    });
    render(<App />);
    await addTasks("Buy milk");

    expect(checkbox("Buy milk")).toBeInTheDocument();
  });
});
