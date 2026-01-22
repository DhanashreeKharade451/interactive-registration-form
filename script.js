//const registrationForm = document.querySelector("#registrationForm");
//const formInput = document.querySelector(".form-group");
let username = document.querySelector("#username");
let emailInput = document.querySelector("#email");
let formInput = document.querySelector("#registrationForm");
let password = document.querySelector("#password");
let confirmPassword = document.querySelector("#confirmPassword")

// let emailspan = document.querySelector(emailError);

formInput.addEventListener('submit',(e) =>{
    e.preventDefault();
    console.dir(formInput);
   //formData.get("username");

    const form = new FormData(formInput);
    const data = {
        //username: formInput.
        username : form.get("username"),
        email :form.get("email"),
       
    }

     if (password.value != confirmPassword.value){  
            console.log("Password Should Same");
            console.log(password);
            console.log(confirmPassword);
        }
     if(password.value.length < 8){
           console.log("Password must be at least 8 characters long.");
        }
    



    console.log(data);
});
 
