// ========== Login Application =========>

// ----- Taking Input From User -----
let username = prompt("Enter Your name");
const email = prompt("Enter your correct email address");
const passwords = prompt("Enter you password");

// ----- Actual Brain -----
if (username === "Monis"){

if (email == "ali.monis18833@habibschools.com" && passwords == "alimonis"){
    alert("Login Successful");
}

else if(email == "ali.monis18833@habibschools.com"){
    alert("Enter your correct passwords")
}

else if(passwords == "alimonis"){
    alert("Enter your correct email")
}

else{
    alert("Login fail")
    alert("Try Again");
}

}
else{
    alert("User Not Matched!");
}
