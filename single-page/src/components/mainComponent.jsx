import { BrowserRouter, Routes, Route, Link} from "react-router-dom";
import MyDefaultComponent, { OtherComponent as MyOtherComponent, SampleComponent as MySampleComponent } from "./homeComponent";
import { AboutComponent } from "./aboutComponent";
import { HelpComponent } from "./helpComponent";
import { EmployeeList } from "./employeeList";
import { UpdateEmployee } from "./updateEmployee";

export function MainComponent() {
    return (
        <div>
            <BrowserRouter>
                <Link style={{marginRight: "7px"}} to="/home">Home</Link>
                <Link style={{marginRight: "7px"}} to="/help">Help</Link>
                <Link style={{marginRight: "7px"}} to="/about">About</Link>
                <Link style={{marginRight: "7px"}} to="/employees">Employee List</Link><br/><br/>

                <Routes>
                    <Route style={{marginRight: "10px"}} path="/home" element={<MyDefaultComponent userName="Mayank" /> } />
                    <Route style={{marginRight: "10px"}} path="/help"  element={<HelpComponent /> }/>
                    <Route style={{marginRight: "10px"}} path="/about" element={<AboutComponent /> }/>
                    <Route style={{marginRight: "10px"}} path="/employees" element={<EmployeeList /> }/>
                    <Route style={{marginRight: "10px"}} path="/updateEmployee/:id" element={<UpdateEmployee /> }/>
                    <Route style={{marginRight: "10px"}} path="/sample" element={<MySampleComponent userName="Mayank" /> } />
                    <Route style={{marginRight: "10px"}} path="/other"  element={<MyOtherComponent /> }/>
                </Routes><br/>

            </BrowserRouter>
        </div>
    );
}

// HigherOrderFunction
// Lifting State Up<br/><br/>