import { View, Text, ScrollView} from "react-native";
import {useState, useEffect} from "react";
import Axios from "axios";

import Employee from "./components/employee";

export default function MainComponent() {

    var [employees, setEmployees] = useState([]);

    useEffect(() => {
        getData();
    }, []);

    function getData() {
        debugger;
        Axios.get("http://localhost:8000/employees").then((response) => {
            setEmployees(response.data)
        });
    }

    function deleteEmployee(empId) {
        debugger;
        Axios.delete("http://localhost:8000/employees/" + empId).then((response) => {
            alert("Employee is Deleted");
            getData();
        });
    }

    debugger;
    return (
        <ScrollView tyle={{padding: 5}}>
            <View style={{padding: 5}}>
                <Text style={{fontSize: 7, borderBottom: ".5px solid black"}}>Given below is the List of Employees in the Company</Text>
            </View>

            {employees.map((employee) => {
                return (
                    <>
                        {employee.empSalary > 15 && (
                            <Employee employee={employee} deleteEmployee={deleteEmployee}></Employee>
                        )}
                    </>
                )
            })} 
        </ScrollView>
    )
}