import { StyleSheet } from "react-native";

var empStyle = StyleSheet.create({
    textItem: {
        fontSize: 5
    }, headerItem: {
        fontSize: 7
    }, containerStyle: {
        padding: 5, 
        borderBottomColor: "black",
        borderBottomWidth: .25,
    }, buttonStyle: {
        backgroundColor: "grey", 
        padding: 2, 
        borderRadius: 5, 
        alignItems: "center", 
        width: 50, 
        marginTop: 5 
    }, buttonTextStyle: { 
        color: "white", 
        fontSize: 5 
    }, listEmployeeContainer: {
        fontSize: 7, 
        borderBottomColor: "black",
        borderBottomWidth: .25
    },
    listEmployeePadding: {
        padding: .25
    }
});

export default empStyle;