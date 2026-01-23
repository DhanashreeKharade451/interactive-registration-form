const formInput= document.getElementById("registrationForm");
const usernameInput = document.getElementById("username");
const password = document.getElementById("password");
const emailInput = document.getElementById("email");
const confirmPassword = document.getElementById("confirmPassword");
const registerButton = document.getElementById("registerButton");

const userNameErr = document.getElementById("usernameError");
const emailErr = document.getElementById("emailError");
const passwordErr = document.getElementById("passwordError");
const confirmPasswordErr = document.getElementById("confirmPasswordError");

// usernameInput.addEventListener("change",(e)=> {
//     console.log(e.target.value);
//     localStorage.setItem('username',usernameInput.value);
//     localStorage.setItem('email',emailInput.value);

// });



window.onload = () =>{
    const savedUsername =localStorage.getItem(usernameInput);
    if(savedUsername){
        usernameInput.value =savedUsername;
    } 

    const savedemail = localStorage.getItem(emailInput);
    if(savedemail){
        emailInput.value = savedemail;
    }
}

// window.addEventListener("DOMContentLoaded", () =>{
//     const savedUsername = localStorage.getItem("usernameInput");
//     if (savedUsername){
//         usernameInput.value = savedUsername;
//     }
    
// });

usernameInput.addEventListener("input", function(event){
    if(usernameInput.validity.valueMissing){
        userNameErr.textContent = "Username is required.";
    }else if(username.validity.tooshort){
        userNameErr.textContent = "Username must be at least 3 characters.";
    } else {
        userNameErr.textContent = "";
    }
});

emailInput.addEventListener("input",function(event){
    if(email.validity.valueMissing) {
        emailErr.textContent = "Email is required";
    }else if(email.validity.typeMismatch){
        emailErr.textContent ="Enter valid Email address.";
    }else{
        emailErr.textContent = "";
    }
});

password.addEventListener("input", function(event){
    if(password.validity.valueMissing){
        passwordErr.textContent = "Password must include uppercase, lowercase, and a number.";
    }else {
        passwordErr.textContent ="";

    }
});

confirmPassword.addEventListener("input", function(event){
    if (confirmPassword.value !== password.value){
        confirmPasswordErr.textContent = "Passw0rd do not match";

    } else{
        confirmPasswordErr.textContent = "";
    }
});



formInput.addEventListener('submit', function(event){
        event.preventDefault();

        let isValid = true;

        if (!usernameInput.checkValidity()){
            userNameErr.textContent = "Invalid username";
            isValid = false;

        }

        if (!emailInput.checkValidity()){
            emailErr.textContent = "Invalid email";
            isValid = false;
        }

        if (!password.checkValidity()){
            emailErr.textContent ="Invalid email";
        }

        if (confirmPassword.value !== password.value){
            passwordErr.textContent = "Password do not match.";
        }

        if (isValid){
            alert ("Registration Sussessful");
            
        }

        localStorage.setItem("formInput", JSON.stringify(usernameInput.value));
        //localStorage.setItem("formInput", JSON.stringify(emailInput.value));
      
           
         formInput.reset();



        
        // console.dir(formInput);
        // //formData.get("username");

        // const form = new FormData(formInput);
        // const data ={
        //     username : form.get("username"),
        //     email : form.get("email")
        // }
        
 });

    


