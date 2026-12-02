import { Child } from "./child";
export function Parent(props) {

    // Props are immutable, we cannot change the props value in child component.
    // Ideally This should not be done..
    // To do...
    // props.generationalInfo.village = "Gurgaon";
    // props.salaryArray.push(40000);

    function modifyData() {
        // Never rendered the Application...
        // Modify the Age => Lifting the state up...
        props.setUserAge(1000)
    }


    return (
        <div>
            <h2>Parent Component: {props.village}</h2>
            <b>Salary Array Length: {props.salaryArray.length}</b>

            <h4>Salary Array:</h4>
            {props.salaryArray.map(salary => {
                return <div>User Salary is {salary}</div>
            })}


            <h2>User Age: {props.userAge}</h2>
            <input type="button" value="Modify Data" onClick={modifyData} />
            <hr/>
            <Child userAge={props.userAge} village={props.village} surName={props.surName} count={props.count} salaryArray={props.salaryArray}></Child>
        </div>
    )
}   