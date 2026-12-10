import {render } from "@testing-library/react";
import Users from "../Components/Users";

beforeEach(() => {

  global.fetch = jest.fn();

});


test("loads users", async () => {

  fetch.mockResolvedValue({

    json: jest.fn().mockResolvedValue([

      { id: 1, name: "Amit" }

    ])

  });


  render(<Users />);


  expect(await screen.findByText("John")).toBeInTheDocument();

});