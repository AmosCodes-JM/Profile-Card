// Profile Name 
const profileCard = document.querySelector("#profile-card");
const profileName = profileCard.querySelector("#name");
profileName.textContent = "Anthony Granston";

//Profile Image 
const profileImage = profileCard.querySelector("#avatar")
profileImage.setAttribute("src", "Work-img-new.png");

// Removed border color due to the image used being transparent
profileImage.classList.remove("border-white")
profileImage.classList.add("border-transparent");

// Reading Skills 
const profileSKills = profileCard.querySelectorAll(".skill-tag");
console.log(profileSKills);

/* ------ LEVEL 2 ------ */
const profileStats = profileCard.querySelector("#stats");
const followCount = profileStats.querySelector("#followers-count");
const profileBtn = profileCard.querySelector("#profileBtn");
const followBtn = profileBtn.querySelector("#follow-btn");
const followToggle = () => followBtn.classList.toggle("is-following");


let count = Number(followCount.textContent); 
followBtn.addEventListener("click", () => {
    followToggle();    
    if (followBtn.classList.contains("is-following")) {
        count ++;
        console.log(count);
        followCount.textContent = count;
    } else {
        count --;
        console.log(count);
        followCount.textContent = count;
    }
})

/* ------ LEVEL 3 ------ */
const profileForm = document.querySelector("#edit-form");

profileForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formMessage = profileForm.querySelector("#form-message");

    // Validation Functions
    const formMessageCheck = (errorMsg) => {
        formMessage.textContent = errorMsg;
    }
    const displayError = (name) => {
        formMessage.classList.remove("hidden");
        name.classList.add("has-error");
    }
    const removeDisplayError = (name) => {
        formMessage.textContent = "";
        formMessage.classList.add("hidden");
        name.classList.remove("has-error");

    }
    

    // Name Validation 
    const nameInput = profileForm.querySelector("#name-input");
    const nameInputCheck = nameInput.value.trim()
    if (nameInputCheck === "") {
        formMessageCheck ("Please enter your name");
        displayError(nameInput);
    } else {
        removeDisplayError(nameInput)
    }

    // Role Validation
    const roleInput = profileForm.querySelector("#role-input");
    const roleInputCheck = roleInput.value.trim();
    if (roleInputCheck === "") {
        formMessageCheck("Please enter your role");
        displayError(roleInput);
    } else {
        removeDisplayError(roleInput)
    }

    // Bio Info Validation  
    const bioInput = profileForm.querySelector("#bio-input");
    const bioInputCheck = bioInput.value.trim();
    if (bioInputCheck === "") {
        formMessageCheck("Bio Information Needed")
        displayError(bioInput);
    } else {
        removeDisplayError(bioInput);
    }

    // Skill Info Validation
    const skillInput = profileForm.querySelector("#skill-input");
    const skillInputCheck = skillInput.value.trim();
    if (skillInputCheck === "") {
        formMessageCheck("Please enter skill");
        displayError(skillInput);
    } else {
        removeDisplayError(skillInput);
    }
})