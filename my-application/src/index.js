import ReactDOM from 'react-dom/client';
import { GettingStarted, headerStyle } from './components/gettingStarted.jsx';

var applicationTheme = "Light";
var sampleArray = [10, 20, 30]
var employeeDetails = {
    employeeAge: 30
}

ReactDOM.createRoot(document.getElementById('root')).render(
    <div>
        <GettingStarted userName="Anshul Gupta" themeColor={applicationTheme} sampleArray={sampleArray} employee={employeeDetails}></GettingStarted>
    </div>
); 