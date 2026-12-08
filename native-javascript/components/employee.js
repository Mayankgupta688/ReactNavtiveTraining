import { Text, View, TouchableOpacity } from "react-native";
import Axios from "axios";

export default function Employee({employee, deleteEmployee}) { 

    function alertDelete() {
        alert("This will be deleted...")
    }

    return (
        <View style={{padding: 5, borderBottom: ".5px solid black"}}>
            <Text style={{fontSize: 7}}>Employee Name is {employee.empName}</Text>
            <Text style={{fontSize: 5}}>Employee Age is {employee.empAge}</Text>
            <Text style={{fontSize: 5}}>Employee Designation is {employee.empDesignation}</Text>
            <Text style={{fontSize: 5}}>Employee Salary is {employee.empSalary}</Text>
            {(employee.empBonus) && (<Text style={{fontSize: 5}}>Employee Bonus is {employee.empBonus}</Text>)}  
            
            <TouchableOpacity style={{backgroundColor: "green", padding: 2, borderRadius: 5, alignItems: "center", width: 50, marginTop: 5 }} 
                              onPress={() => deleteEmployee(employee.id)}>
                <Text style={{ color: "white", fontSize: 5 }}>
                    Delete Employee
                </Text>
            </TouchableOpacity>
            
        </View>
    )
}