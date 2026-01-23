*****----Answers of Reflection Questions---***********
How did event.preventDefault() help in handling form submission?
*
event.preventDefault() was essential because it stopped the browser’s default form submission behavior, which normally reloads the page. By preventing this, I was able to fully control the form logic using JavaScript. This allowed me to validate inputs, display custom error messages, save data to localStorage, and show a success message. It improved the user experience by keeping interactions smooth and responsive.

***************************************************************************************************************
What is the difference between using HTML5 validation attributes and JavaScript-based validation? Why might you use both?
*
HTML5 validation attributes like required, type, minlength, and pattern provide built-in validation that is easy to implement and handled directly by the browser. JavaScript-based validation, on the other hand, allows for more control, such as creating custom error messages, validating complex conditions (like matching passwords), and handling validation in real time.

Using both together provides the best experience: HTML5 validation ensures a basic level of correctness, while JavaScript enhances usability by offering customized feedback and dynamic validation behavior.
*******************************************************************************************************************************************************************************
Explain how you used localStorage to persist and retrieve the username. What are the limitations of localStorage for storing sensitive data?
*

After a successful form submission, I saved the username using localStorage.setItem("formInput", JSON.stringify(usernameInput.value)); When the page loads, I retrieved it using localStorage.getItem("username") and pre-filled the username input field. This ensured the data persisted even after refreshing the page.

However, localStorage is not secure . It also has storage size limits and no built-in expiration mechanism.
******************************************************************************************************************************************************
Describe a challenge you faced in implementing the real-time validation and how you solved it.
*
One challenge was managing real-time validation without overwhelming the user with error messages as they typed. Initially, errors appeared too aggressively. I solved this by carefully checking the input’s validity state using the Constraint Validation API and updating error messages only when necessary. I also cleared error messages immediately when the input became valid, which made the experience smoother and less frustrating for users.
**************************************************************************************************************************************************************************
How did you ensure that custom error messages were user-friendly and displayed at the appropriate times?
*
I ensured error messages were clear, specific, and easy to understand by avoiding technical language. Instead of generic messages like “Invalid input,” I used helpful guidance such as “Password must be at least 8 characters long, include an uppercase letter, a lowercase letter, and a number.” Error messages were displayed next to each input field using <span> elements and updated in real time using input event listeners. This approach provided immediate feedback while keeping the interface clean and user-friendly.
********************************************************************************************************************************************************************************

