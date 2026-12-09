import { useState, useEffect, useRef } from "react";
import Axios from "axios";

export default function useEmployee() {
    var [employees, setEmployees] = useState([]);
    var functionList = useRef({})

    useEffect(() => {
        functionList.current.getData();
    }, [])

    functionList.current.getData = () => {

        Axios.get("http://localhost:8000/employees").then((response) => {
            setEmployees(response.data)
        });
    }

    functionList.current.deleteEmployee = (empId) => {

        Axios.delete("http://localhost:8000/employees/" + empId).then((response) => {
            alert("Employee is Deleted");
            functionList.current.getData();
        });
    }


    return {
        employees: employees, 
        inputFunction: functionList.current
    };
}