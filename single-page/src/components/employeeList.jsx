import { useEffect, useState} from "react";
import { useNavigate } from "react-router-dom";

import Axios from "axios";

export function EmployeeList() {

    var [empList, setEmpList] = useState([]);
    var navigate = useNavigate()


    useEffect(() => {
        getData();
    }, [])

    function deleteEmployee(deleteEmployee) {
        Axios.delete("http://localhost:8000/employees/" + deleteEmployee.id).then(function() {
            
            // var newEmplList = empList.filter((employee) => {
            //     return employee.id !== deleteEmployee.id
            // });

            // setEmpList(newEmplList); 

            getData();

        })
    }

    function getData(){
        Axios.get("http://localhost:8000/employees").then((response) => {
            setEmpList(response.data);
        })
    }

    function modifyEmployee(employee) {
        navigate("/updateEmployee/" + employee.id)

    }

    return (
        <>
            <h1>The List of Employees is Given Below</h1>


            {empList.map((employee) => {
                return (
                    <>
                        <h2>Employee Name: {employee.empName}</h2>
                        <h3>Employee Age: {employee.empAge}</h3>
                        <input type="button" value="Modify" onClick={function() {modifyEmployee(employee)}} />
                        <input type="button" value={"Delete Employee: " + employee.empName} onClick={function() {deleteEmployee(employee)}}></input><hr/>
                    </>
                )
            })}
        </>
    )
}

// localhost:3000/employees