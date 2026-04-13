
function checkLogin() {
    let user = document.getElementById("userInput").value;
    let pass = document.getElementById("passInput").value;
    
    // variable for switch status
    let status = "";

    // Step 1: Check credentials using if-else
    if (user == "" || pass == "") {
        status = "empty";
    } 
    else if (user == "dejan" && pass == "101230274") {
        status = "granted";
    } 
    else {
        status = "denied";
    }

    // Step 2: Use switch for visual output
    switch (status) {
        case "granted":
            document.getElementById("displayResult").innerHTML = "Status: Access granted";
            document.getElementById("displayResult").style.color = "green";
            alert("Login Successful!");
            break;

        case "denied":
            document.getElementById("displayResult").innerHTML = "Status: Access denied";
            document.getElementById("displayResult").style.color = "red";
            break;

        case "empty":
            document.getElementById("displayResult").innerHTML = "Status: Please fill out all fields";
            document.getElementById("displayResult").style.color = "orange";
            break;

        default:
            document.getElementById("displayResult").innerHTML = "Status: Error";
    }
}