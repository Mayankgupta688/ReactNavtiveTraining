import { View, Text} from "react-native";

export default function Header(props) {
    return (
        <View style={{backgroundColor: "red", padding: 5}}>
            <Text style={{fontSize: 8}}>Welcome to Session: {props.companyName}</Text>
        </View>
    )
}