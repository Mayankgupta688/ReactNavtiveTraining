
import { ScrollView, Text, View } from 'react-native';
import Footer from './Footer';
import Header from './Header';
import MainComponent from './MainComponent';
import UserInput from "./components/userInput"

export default function App() {
  return (
      <View style={{flex: 1, justifyContent: 'space-between'}}>
        <Header companyName="Sunlife"></Header>
        <MainComponent></MainComponent>
        <Footer></Footer>
      </View>
  );
}