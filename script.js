function showScreen(screenId){

let screens = document.querySelectorAll(".screen");

screens.forEach(function(screen){
screen.classList.remove("active");
});

document.getElementById(screenId).classList.add("active");

}

document.getElementById("loginForm").addEventListener("submit", function(e){

e.preventDefault();

let username = document.getElementById("loginUser").value;
let password = document.getElementById("loginPass").value;

if(username !== "" && password !== ""){
alert("Login Successful!");
}
else{
alert("Please enter credentials");
}

});


document.getElementById("registerForm").addEventListener("submit", function(e){

e.preventDefault();

showScreen("otp");

});


function verifyOTP(){

alert("OTP Verified Successfully");

showScreen("success");

}