import { TextInput, Text } from "react-native";
import { useState } from "react";
export default function UserInput() {
    var [inputName, setInputName] = useState("Mayank");

    function updateValue(newValue) {
        setInputName(newValue)
    }   

    return (
        <>
            <Text> Enter Name for the User</Text>
            <TextInput placeholder="Please enter Name" defaultValue={inputName} onChangeText={updateValue}></TextInput>
            <Text>Selected Name is: {inputName}</Text>
        </>
    )
}