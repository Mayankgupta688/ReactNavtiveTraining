import { Text, View, TouchableOpacity, StyleSheet } from "react-native";
import empStyle from "../styling/empStyleFile";

export default function Employee({ employee, inputFunction }) {
    return (
        <View style={empStyle.containerStyle}>
            <Text style={empStyle.headerItem}>Employee Name is {employee.empName}</Text>
            <Text style={empStyle.textItem}>Employee Age is {employee.empAge}</Text>
            <Text style={empStyle.textItem}>Employee Designation is {employee.empDesignation}</Text>
            <Text style={empStyle.textItem}>Employee Salary is {employee.empSalary}</Text>
            {(employee.empBonus) && (<Text style={empStyle.textItem}>Employee Bonus is {employee.empBonus}</Text>)}  
            
            <TouchableOpacity style={empStyle.buttonStyle} onPress={() => inputFunction.deleteEmployee(employee.id)}>
                <Text style={empStyle.buttonTextStyle}>
                    Delete Employee
                </Text>
            </TouchableOpacity>
        </View>
    )
}       