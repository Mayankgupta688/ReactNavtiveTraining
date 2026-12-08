function getData() {
    debugger;
    Axios.get("http://localhost:8000/employees").then((response) => {
        setEmployees(response.data)
    });
}

function deleteEmployee(empId) {
    debugger;
    Axios.delete("http://localhost:8000/employees/" + empId).then((response) => {
        alert("Employee is Deleted");
        getData();
    });
}