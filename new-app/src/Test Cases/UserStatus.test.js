import { render, screen } from "@testing-library/react";
import UserStatus from "../Components/UserStatus";

test("shows login message", () => {
  render(
<UserStatus isLoggedIn={true} />
  );
  expect(
    screen.getByText(
      "Please Login"
    )
  ).toBeInTheDocument();
});