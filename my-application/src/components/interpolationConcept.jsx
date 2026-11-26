import { OtherFunction } from "./otherFunction.jsx";
export function GettingStarted() {
    var random = Math.floor(Math.random() * 30);
    var namesArray = ["Mayank", "Anshul", "Rahul"];

    var employeeDetails = {
        name: "Mayank Gupta",
        age: 30
    }

    var jsxData = <h1>This is JSX Code</h1>
    
    return (
        <>
            <h1>I am {namesArray[0]} with age {employeeDetails.age}, My Random Number is {random}</h1> 
            {jsxData} 
            <h3>This is other data</h3>
            {returnJSX()}
            <OtherFunction></OtherFunction>
        </>
    )
}

function returnJSX() {
    return <h4>This is JSX returned from a function</h4>
}