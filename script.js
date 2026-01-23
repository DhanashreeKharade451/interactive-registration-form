
const formInput = document.querySelector("#registrationForm");
const usernameInput = document.querySelector("#username");
const password = document.querySelector("#password");
const emailInput = document.querySelector("#email");
const confirmPassword = document.querySelector("#confirmPassword");
const registerButton = document.getElementById('registerButton');

const userNameErr = document.getElementById('usernameError');
const emailErr = document.getElementById('emailError');
const passwordErr = document.getElementById('passwordError');
const confirmPasswordErr = document.getElementById('confirmPasswordError');

usernameInput.addEventListener("change",(e)=> {
    console.log(e.target.value);
    localStorage.setItem('username',usernameInput.value);
    localStorage.setItem('email',emailInput.value);

});

window.addEventListener("DOMContentLoaded", () =>{
    const savedUsername = localStorage.getItem("username");
    if (savedUsername){
        usernameInput.value =savedUsername;
    }
    
});

usernameInput.addEventListener("input", ()=>{
    if(usernameInput.validity.valueMissing){
        userNameErr.textContent = "Username is required.";
    }else if(username.validity.tooshort){
        userNameErr.textContent = "Username must be at least 3 characters.";
    } else {
        userNameErr.textContent = "";
    }
});

emailInput.addEventListener("input",()=>{
    if(email.validity.valueMissing) {
        emailErr.textContent = "Email is required";
    }else if(email.validity.typeMismatch){
        emailErr.textContent ="Enter valid Email address.";
    }else{
        emailErr.textContent = "";
    }
});

password.addEventListener("input", () =>{
    if(password.validity.valueMissing){
        passwordErr.textContent = "Password must include uppercase, lowercase, and a number.";
    }else {
        passwordErr.textContent ="";

    }
});

confirmPassword.addEventListener("input", ()=>{
    if (confirmPassword.value !== password.value){
        confirmPasswordErr.textContent = "Passw0rd do not match";

    } else{
        confirmPasswordErr.textContent = "";
    }
});



// formInput.addEventListener('submit', (event) =>{
//         event.preventDefault();
//         // console.dir(formInput);
//         // //formData.get("username");

//         // const form = new FormData(formInput);
//         // const data ={
//         //     username : form.get("username"),
//         //     email : form.get("email")
//         // }
        
//  });

    


