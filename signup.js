// signup.js - Beginner version: Store registration form values in an array

// Create an empty array to store users
var registeredUsers = [];

document.addEventListener('DOMContentLoaded', function() {
  var form = document.querySelector('.signup-form');
  if (!form) return;

  form.addEventListener('submit', function(event) {
    event.preventDefault(); // Stop the form from submitting

    // Get values from the form
    var fullname = form.fullname.value;
    var company = form.company.value;
    var empid = form.empid.value;
    var email = form.email.value;
    var password = form.password.value;
    var confirmpassword = form.confirmpassword.value;
    var terms = form.terms.checked;

    // Check if all fields are filled
    if (!fullname || !company || !empid || !email || !password || !confirmpassword) {
      alert('Please fill in all fields.');
      return;
    }
    // Check if passwords match
    if (password !== confirmpassword) {
      alert('Passwords do not match.');
      return;
    }
    // Check if terms are accepted
    if (!terms) {
      alert('Please accept the Terms & Conditions and Privacy Policy.');
      return;
    }

    // Add the user to the array
    var user = {
      fullname: fullname,
      company: company,
      empid: empid,
      email: email,
      password: password // Do not store plain passwords in real apps!
    };
    registeredUsers.push(user);

    alert('Registration successful!');
    form.reset();
    // Show the array in the console
    console.log(registeredUsers);
  });
});
