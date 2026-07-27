let form = document.getElementById("regForm");
let details = document.getElementById("details");

form.addEventListener("submit", function(event){

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let dob = document.getElementById("dob").value;
    let city = document.getElementById("city").value;

    let gender = document.querySelector('input[name="gender"]:checked');

    if(gender){
        gender = gender.value;
    }else{
        gender = "Not Selected";
    }

    details.innerHTML += `
        <div class="card">
            <h3>Registered User</h3>
            <p><b>Name:</b> ${name}</p>
            <p><b>Email:</b> ${email}</p>
            <p><b>Password:</b> ${password}</p>
            <p><b>Date of Birth:</b> ${dob}</p>
            <p><b>Gender:</b> ${gender}</p>
            <p><b>City:</b> ${city}</p>
        </div>
    `;

    form.reset();

});