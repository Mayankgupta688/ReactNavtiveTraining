import { BrowserRouter, Routes, Route, Link} from "react-router-dom";
import { HomeComponent } from "./homeComponent";
import { AboutComponent } from "./aboutComponent";
import { HelpComponent } from "./helpComponent";

export function MainComponent() {
    return (
        <div>
            <header>This is Header</header>
            <BrowserRouter>
                <h1>Welcome to My App</h1>
                <p>This is the main component.</p>

                <Link style={{marginRight: "7px"}} to="/home">Home</Link>
                <Link style={{marginRight: "7px"}} to="/help">Help</Link>
                <Link style={{marginRight: "7px"}} to="/about">About</Link>

                <Routes>
                    <Route style={{marginRight: "10px"}} path="/home" element={<HomeComponent /> } />
                    <Route style={{marginRight: "10px"}} path="/help"  element={<HelpComponent /> }/>
                    <Route style={{marginRight: "10px"}} path="/about" element={<AboutComponent /> }/>
                </Routes><br/>
            </BrowserRouter>
            <footer>This is Footer</footer>
        </div>
    );
}