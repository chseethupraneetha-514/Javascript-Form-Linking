function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let mobile = document.getElementById("mobile").value;
    let dob = document.getElementById("dob").value;
    let city = document.getElementById("city").value;
    let state = document.getElementById("state").value;
    let address = document.getElementById("address").value;

    // Name validation
    if (name == "") {
        alert("Please enter your name");
        return false;
    }

    // Email validation
    if (email == "") {
        alert("Please enter your email");
        return false;
    }

    // Mobile validation
    if (mobile == "") {
        alert("Please enter your mobile number");
        return false;
    }

    if (mobile.length != 10 || isNaN(mobile)) {
        alert("Please enter a valid 10-digit mobile number");
        return false;
    }

    // Date of Birth validation
    if (dob == "") {
        alert("Please select your date of birth");
        return false;
    }

    // City validation
    if (city == "") {
        alert("Please select your city");
        return false;
    }

    // State validation
    if (state == "") {
        alert("Please select your state");
        return false;
    }

    // Address validation
    if (address == "") {
        alert("Please enter your address");
        return false;
    }

    alert("Linked Successfully!");
    return true;
}
