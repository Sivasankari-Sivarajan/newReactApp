import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Login from "../Components/Login";

test("accepts user input", async () => {
  render(<Login />);
  const input =
    screen.getByPlaceholderText(
      "Enter Name"
    );

 await userEvent.type(
    input,
    "Pallavi"
  );

  expect(input).toHaveValue("Pallavi");
});