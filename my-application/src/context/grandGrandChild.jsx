import { useContext } from "react";
import { GenerationalInfo } from "./preserveData";
export function GrandGrandChild() {
    debugger;
    var generationalInfo = useContext(GenerationalInfo);
    return (
        <div>
            <h2>Grand Grand Child Village: {generationalInfo?.village}</h2>
            <h2>Grand Grand Grand Child Surname: {generationalInfo?.surName}</h2>
        </div>
    )
}       