import { View, Text, ScrollView} from "react-native";
import useEmployee from "./customHooks/useEmployee";
import Employee from "./components/employee";
import empStyle from "./styling/empStyleFile";

export default function MainComponent() {
    debugger;
    var {employees, inputFunction} = useEmployee();
    return (
        <ScrollView tyle={empStyle.listEmployeePadding}>
            <View style={empStyle.listEmployeePadding}>
                <Text style={empStyle.listEmployeeContainer}>Given below is the List of Employees in the Company</Text>
            </View>

            {employees.map((employee) => {
                return (
                    <>
                        {employee.empSalary > 15 && (
                            <Employee employee={employee} inputFunction={inputFunction}></Employee>
                        )}
                    </>
                )
            })} 
        </ScrollView>
    )
}