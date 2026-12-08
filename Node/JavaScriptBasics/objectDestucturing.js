var data = {
    userName: "Mayank",
    userAge: 30,
    userDesignation: "Developer",
    address: {
        street: "Gurgaon",
        state: "Haryana"
    },
    userInfo: "fkadjhk",
    userFatherName: "sjgdaf"
}

var { address, userName: employeeName, userFatherName: fatherName } = data;

console.log(employeeName)
console.log(address)
console.log(fatherName)
debugger;