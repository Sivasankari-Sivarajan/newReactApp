1. Theme Switcher (Basic)
Problem Statement
Create a component that allows users to switch between Light Theme and Dark Theme.
Requirements
•	Default theme should be Light
•	Display the current theme on the screen
•	A button should toggle the theme
•	Clicking multiple times should alternate between Light and Dark
________________________________________
Component
import { useState } from "react";

function ThemeSwitcher() {
const [theme, setTheme] = useState("Light");

const toggleTheme = () => {
setTheme((prev) =>
prev === "Light" ? "Dark" : "Light"
);
};
return (
<div>
<h2>Theme: {theme}</h2>
<button onClick={toggleTheme}>
Switch Theme
</button>
</div>
);
}

export default ThemeSwitcher;
Test Cases
Test File
import { render, screen, fireEvent } from "@testing-library/react";
import ThemeSwitcher from "./ThemeSwitcher";

describe("ThemeSwitcher", () => {

test("renders component", () => {
render(<ThemeSwitcher />);

expect(
screen.getByRole("button")
).toBeInTheDocument();
});

test("shows light theme by default", () => {
render(<ThemeSwitcher />);

expect(
screen.getByText("Theme: Light")
).toBeInTheDocument();
});

test("changes to dark theme", () => {
render(<ThemeSwitcher />);

fireEvent.click(
screen.getByRole("button")
);

expect(
screen.getByText("Theme: Dark")
).toBeInTheDocument();
});

test("toggles back to light theme", () => {
render(<ThemeSwitcher />);

const button = screen.getByRole("button");

fireEvent.click(button);
fireEvent.click(button);

expect(
screen.getByText("Theme: Light")
).toBeInTheDocument();
});
});
2. FAQ Accordion (Basic)
Problem Statement
Display a question. Clicking the question should reveal the answer. Clicking again should hide it.
Requirements
•	Answer hidden initially
•	Click question → Show answer
•	Click again → Hide answer
Component
import { useState } from "react";

function FAQAccordion() {
const [open, setOpen] = useState(false);

return (
<div>
<button
onClick={() => setOpen(!open)}
>
What is React?
</button>

{open && (
<p>
React is a JavaScript library for
building user interfaces.
</p>
)}
</div>
);
}

export default FAQAccordion;

Test Cases
import { render, screen, fireEvent } from "@testing-library/react";
import FAQAccordion from "./FAQAccordion";

describe("FAQAccordion", () => {

test("answer hidden initially", () => {
render(<FAQAccordion />);

expect(
screen.queryByText(/React is a JavaScript/i)
).not.toBeInTheDocument();
});

test("opens answer", () => {
render(<FAQAccordion />);

fireEvent.click(
screen.getByRole("button")
);

expect(
screen.getByText(/React is a JavaScript/i)
).toBeInTheDocument();
});

test("closes answer", () => {
render(<FAQAccordion />);

const btn = screen.getByRole("button");

fireEvent.click(btn);
fireEvent.click(btn);

expect(
screen.queryByText(/React is a JavaScript/i)
).not.toBeInTheDocument();
});

});

3. Password Visibility Toggle (Basic)
Problem Statement
Implement a password field with a button that allows the user to view or hide the password.
Requirements
•	Password hidden initially
•	Click "Show" → Password visible
•	Click "Hide" → Password hidden again
________________________________________
Component
import { useState } from "react";

function PasswordToggle() {
const [show, setShow] = useState(false);

return (
<>
<input
aria-label="password"
type={show ? "text" : "password"}
/>

<button
onClick={() => setShow(!show)}
>
{show ? "Hide" : "Show"}
</button>
</>
);
}

export default PasswordToggle;

Test Cases
import { render, screen, fireEvent } from "@testing-library/react";
import PasswordToggle from "./PasswordToggle";

test("password hidden initially", () => {
render(<PasswordToggle />);

expect(
screen.getByLabelText("password")
).toHaveAttribute("type", "password");
});

test("show password", () => {
render(<PasswordToggle />);

fireEvent.click(
screen.getByText("Show")
);

expect(
screen.getByLabelText("password")
).toHaveAttribute("type", "text");
});

test("hide password again", () => {
render(<PasswordToggle />);

const button = screen.getByRole("button");

fireEvent.click(button);
fireEvent.click(button);

expect(
screen.getByLabelText("password")
).toHaveAttribute("type", "password");
});

4. Notification Badge (Basic)
Problem Statement
Show unread notification count passed from props.
Requirements
•	Notification count displayed
•	Handle zero notifications
•	Render badge correctly
________________________________________
Component
function NotificationBadge({ count }) {
return (
<div>
Notifications:
<span data-testid="badge">
{count}
</span>
</div>
);
}

export default NotificationBadge;

Test Cases

import { render, screen } from "@testing-library/react";
import NotificationBadge from "./NotificationBadge";

test("displays notification count", () => {
render(<NotificationBadge count={5} />);

expect(
screen.getByTestId("badge")
).toHaveTextContent("5");
});

test("handles zero count", () => {
render(<NotificationBadge count={0} />);

expect(
screen.getByTestId("badge")
).toHaveTextContent("0");
});

5. Todo Filter (Basic)
Problem Statement
Filter tasks based on status.
Requirements
•	Show all todos initially
•	Filter Active
•	Filter Completed
________________________________________
Component
import { useState } from "react";

function TodoFilter() {
const todos = [
{ id: 1, task: "Learn React", completed: true },
{ id: 2, task: "Learn Jest", completed: false }
];

const [filter, setFilter] = useState("all");

const filteredTodos =
filter === "all"
? todos
: todos.filter(
item =>
item.completed ===
(filter === "completed")
);

return (
<>
<select
onChange={(e) =>
setFilter(e.target.value)
}
>
<option value="all">All</option>
<option value="completed">
Completed
</option>
<option value="active">
Active
</option>
</select>

{filteredTodos.map((todo) => (
<p key={todo.id}>{todo.task}</p>
))}
</>
);
}

export default TodoFilter;

Test Cases
test("shows all todos initially");

test("shows completed todos");

test("shows active todos");

test("updates list when filter changes");

6. Fetch Users API (Advanced)
Problem Statement
Fetch users from API and display them.
Requirements
•	Loading state
•	API call after mount
•	Show users
•	Handle API errors
________________________________________
Component
import { useEffect, useState } from "react";

function Users() {
const [users, setUsers] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
fetch("/users")
.then((res) => res.json())
.then((data) => {
setUsers(data);
setLoading(false);
});
}, []);

if (loading) {
return <p>Loading...</p>;
}

return (
<>
{users.map(user => (
<p key={user.id}>{user.name}</p>
))}
</>
);
}

export default Users;

Test Cases
global.fetch = jest.fn();

test("shows loading");

test("calls api once");

test("renders fetched users");

test("renders multiple users");

test("handles api success");

7. Shopping Cart Summary (Advanced)
Problem Statement
Display cart items and calculate total bill.
Requirements
•	Show products
•	Show total
•	Handle empty cart
________________________________________
Component
function CartSummary({ items }) {
const total = items.reduce(
(sum, item) => sum + item.price,
0
);

return (
<>
<h2>Total: ₹{total}</h2>

{items.map(item => (
<p key={item.id}>
{item.name}
</p>
))}
</>
);
}

export default CartSummary;

Test Cases
test("renders items");

test("calculates total correctly");

test("handles empty cart");

test("shows total zero for empty cart");

8. Multi-Step Registration Form (Advanced)
Problem Statement
Create a 3-step registration form.
Requirements
•	Step 1: Name
•	Step 2: Email
•	Step 3: Review Details
•	Next button navigation
________________________________________
Component
import { useState } from "react";

function MultiStepForm() {
const [step, setStep] = useState(1);

return (
<>
<h2>Step {step}</h2>

{step < 3 && (
<button
onClick={() =>
setStep(step + 1)
}
>
Next
</button>
)}
</>
);
}

export default MultiStepForm;

Test Cases

import { render, screen, fireEvent } from "@testing-library/react";
import MultiStepForm from "./MultiStepForm";

describe("MultiStepForm", () => {

test("renders component successfully", () => {
render(<MultiStepForm />);

expect(
screen.getByText("Step 1")
).toBeInTheDocument();
});

test("shows Step 1 initially", () => {
render(<MultiStepForm />);

expect(
screen.getByText("Step 1")
).toBeInTheDocument();
});

test("displays Next button on Step 1", () => {
render(<MultiStepForm />);

expect(
screen.getByRole("button", {
name: /next/i,
})
).toBeInTheDocument();
});

test("moves from Step 1 to Step 2 when Next is clicked", () => {
render(<MultiStepForm />);

fireEvent.click(
screen.getByRole("button", {
name: /next/i,
})
);

expect(
screen.getByText("Step 2")
).toBeInTheDocument();
});

test("moves from Step 2 to Step 3 when Next is clicked twice", () => {
render(<MultiStepForm />);

const nextButton = screen.getByRole("button", {
name: /next/i,
});

fireEvent.click(nextButton);
fireEvent.click(nextButton);

expect(
screen.getByText("Step 3")
).toBeInTheDocument();
});

test("hides Next button on final step", () => {
render(<MultiStepForm />);

const nextButton = screen.getByRole("button", {
name: /next/i,
});

fireEvent.click(nextButton);
fireEvent.click(nextButton);

expect(
screen.queryByRole("button", {
name: /next/i,
})
).not.toBeInTheDocument();
});

test("does not allow navigation beyond Step 3", () => {
render(<MultiStepForm />);

const nextButton = screen.getByRole("button", {
name: /next/i,
});

fireEvent.click(nextButton);
fireEvent.click(nextButton);

expect(
screen.getByText("Step 3")
).toBeInTheDocument();

expect(
screen.queryByRole("button", {
name: /next/i,
})
).not.toBeInTheDocument();
});

});


9. Debounced Search (Advanced)
Problem Statement
Update search value only after user stops typing for 500ms.
________________________________________
Component
import { useState, useEffect } from "react";

function DebouncedSearch() {
const [text, setText] = useState("");
const [search, setSearch] = useState("");

useEffect(() => {
const timer = setTimeout(() => {
setSearch(text);
}, 500);

return () => clearTimeout(timer);
}, [text]);

return (
<>
<input
onChange={(e) =>
setText(e.target.value)
}
/>

<p>{search}</p>
</>
);
}

Test Cases
jest.useFakeTimers();

test("does not update immediately");

test("updates after 500ms");

test("clears previous timer");

test("shows latest typed value");

10. Kanban Board (Advanced)
Problem Statement
Create a board with:
•	Todo
•	In Progress
•	Done
Users can move tasks between columns.
Requirements
•	Move task from Todo → Done
•	Update UI
•	Update task count
________________________________________
Simplified Component
import { useState } from "react";

function KanbanBoard() {
const [todo, setTodo] =
useState(["Task A"]);

const [done, setDone] =
useState([]);

const moveTask = () => {
setDone([...done, todo[0]]);
setTodo([]);
};

return (
<>
<h3>Todo</h3>

{todo.map(task => (
<p key={task}>{task}</p>
))}

<button onClick={moveTask}>
Complete Task
</button>

<h3>Done</h3>

{done.map(task => (
<p key={task}>{task}</p>
))}
</>
);
}

export default KanbanBoard;

Test Cases

test("task appears in todo initially");

test("moves task to done");

test("removes task from todo");

test("updates done list");

test("complete button works");
