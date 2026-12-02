import { useContext } from "react";
import { GenerationalInfo } from "./preserveData";

export function GrandChild() {
    var generationalInfo = useContext(GenerationalInfo);
    return (
        <div>
            <h2>Grand Child Village: {generationalInfo.village}</h2>
            <h2>Grand Child Surname: {generationalInfo.surName}</h2>
        </div>
    )
}       