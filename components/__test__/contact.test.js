import { render,screen } from "@testing-library/react"
import Contact from "../Contact"
import "@testing-library/jest-dom";

test("Should have a heading in contact us componenet",()=>{
render(<Contact/>)
//query
const heading=screen.getByRole("heading");
//Assertion
expect(heading).toBeInTheDocument();
})


//placeholder
test("Should have a placeholder in contact us componenet",()=>{
render(<Contact/>)
//querying
const placeholder=screen.getByPlaceholderText("name")
expect(placeholder).toBeInTheDocument();
})

//button
it("Should have a button in contact us componenet",()=>{
render(<Contact/>)
const button=screen.getByText("Submit");
expect(button).toBeInTheDocument();
})

//total input ele's

it("Should have 2 inputs tages in contact us componenet",()=>{
render(<Contact/>)
const inputBoxes=screen.getAllByRole("textbox")
// console.log(input.length);
//console.log(inputBoxes);
expect(inputBoxes.length).toBe(2);
})