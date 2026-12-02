export function GrandChild(props) {
    return (
        <div>
            <h4>Grand Child Component: {props.village}</h4>
            <h4>Count: {props.count}</h4>
            <h4>Salary Array: {props.salaryArray}</h4>
            <h4>Salary Array:</h4>
            {props.salaryArray.map(salary => {
                return <div>User Salary is {salary}</div>
            })}

            <h4>Salary Array length: {props.salaryArray.length}</h4>
            <h4>Age: {props.userAge}</h4>
        </div>
    )
}       