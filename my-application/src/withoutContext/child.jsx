import { GrandChild } from "./grandChild";
export function Child(props) {
    return (
        <div>
            <h3>Child Component: {props.village}</h3><hr/>
            <h4>Salary Array Length: {props.salaryArray.length}</h4>
            <GrandChild village={props.village} count={props.count} userAge={props.userAge} salaryArray={props.salaryArray}></GrandChild>
        </div>
    )
}   