import { sum } from "../sum"

test("It should be calcualted the two digits",()=>{

    const result=sum(6,4);

    expect(result).toBe(10);
})