//const registrationForm = document.querySelector("#registrationForm");
//const formInput = document.querySelector(".form-group");
const formInput = document.querySelector("#registrationForm");
const usernameInput = document.querySelector("#username");
const password = document.querySelector("#password");
const emailInput = document.querySelector("#email");
const confirmPassword = document.querySelector("#confirmPassword");
const registerButton = document.getElementById('registerButton');

const userNameErr = document.getElementById('usernameError');
const emainErr = document.getElementById('emailError');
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

formInput.addEventListener('submit', (e) =>{
        e.preventDefault();
        console.dir(formInput);
        //formData.get("username");

        const form = new FormData(formInput);
        username : form.get("username"),
        email : form.get("email"),
 });
// formInput.addEventListener('submit',(e) =>{
//     e.preventDefault();
//     console.dir(formInput);
//    //formData.get("username");

//     const form = new FormData(formInput);
//     const data = {
//         //username: formInput.
//         username : form.get("username"),
//         email :form.get("email"),
       
//     }

//      if (password.value != confirmPassword.value){  
//             console.log("Password Should Same");
//             console.log(password);
//             console.log(confirmPassword);
//         }
//      if(password.value.length < 8){
//            console.log("Password must be at least 8 characters long.");
//         }
    



//     console.log(data);
// });
 
