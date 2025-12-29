const submitBtn = document.getElementById("submitBtn");

submitBtn.addEventListener("click", function () {
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const male = document.getElementById("male");
    const female = document.getElementById("female");
    const ratingValue = document.getElementById("rating");
    const checkboxGroup = document.querySelectorAll('input[name="interests"]:checked');
    const textarea = document.getElementById("comments");
    const userData = document.getElementById("userData");

    while (userData.firstChild) {
        userData.lastChild.remove();
    }

    let nameQ = document.createElement("p");
    nameQ.innerText = name.value;

    let emailQ = document.createElement("p");
    emailQ.textContent = email.value;

    let gender = document.createElement("p");
    if (male.checked) {
        gender.textContent = "male";
    }
    else if(female.checked = "female") {
        gender.textContent = "female";
    }

    let ratingQ = document.createElement("p");
    ratingQ.textContent = ratingValue.value;

    const checkboxes = document.querySelectorAll('input[name="interests"]:checked');
    let interests = document.createElement("p");
    checkboxes.forEach(function(interest) {
      if (interest.checked) {
            interests.textContent += interest.value + " |   ";
        }
    });

    let comments = document.createElement("p");
    comments.textContent = textarea.value;

    userData.appendChild(nameQ);
    userData.appendChild(emailQ);
    userData.appendChild(gender);
    userData.appendChild(ratingQ);
    userData.appendChild(interests);
    userData.appendChild(comments);

});