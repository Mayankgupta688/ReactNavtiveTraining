import Axios from "axios";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom"

export function UpdateEmployee() {
    debugger;
    var { id } = useParams();
    var [employee, setEmployee] = useState({});
    var navigate = useNavigate();

    useEffect(() => {
        debugger;
        Axios.get("http://localhost:8000/employees/" + id).then((response) => {
            debugger;
            setEmployee(response.data);
        })
    }, [])

    function changeData(event) {
        setEmployee({
            ...employee,
            [event.target.id]: event.target.value
        })

        
    }

    function saveEmployee() {
        Axios.put("http://localhost:8000/employees/" + id, employee).then(response => {
            navigate("/employees");
        })
    }

    return (
        <>
            Employee Name: <input id="empName" type="text" value={employee.empName} onChange={changeData}/><br/>
            Employee Age: <input id="empAge" type="text" value={employee.empAge} onChange={changeData}/><br/>
            Employee Salary: <input id="empSalary" type="text" value={employee.empSalary} onChange={changeData}/><br/>
            Employee Designation: <input id="empDesignation" type="text" value={employee.empDesignation} onChange={changeData}/><br/>
            <input type="button" value="Save Employee" onClick={saveEmployee} />
        </>
    )
}