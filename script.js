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
// console.log(profileSKills);

/* ------ LEVEL 2 ------ */
const profileStats = profileCard.querySelector("#stats");
const profileBtn = profileCard.querySelector("#profileBtn");
// Follow updates
const followCounter = profileStats.querySelector("#followers-count");
const followBtn = profileBtn.querySelector("#follow-btn");
// Toggle Function
const followToggle = () => followBtn.classList.toggle("is-following");
// Like Updates
const likeCounter = profileStats.querySelector("#likes-count")
const likedBtn = profileBtn.querySelector("#like-btn");
// Toggle Function
const likeToggle = () => likedBtn.classList.toggle("is-liked");
// Dark Toggle Function
const themeBtn = profileCard.querySelector("#theme-btn");
themeBtn.addEventListener("click", () => {
    console.log("Event toggled!");
    profileCard.classList.toggle("dark-card");
    profileCard.classList.toggle("dark-button");
})



// Follow and Like Counter Update Function 
let count = Number(followCounter.textContent); 
followBtn.addEventListener("click", () => {
    followToggle();    
    if (followBtn.classList.contains("is-following")) {
        count ++;
        followCounter.textContent = count;
    } else {
        count --;
        followCounter.textContent = count;
    }
})

likedBtn.addEventListener("click", () => {
    likeToggle()
    if(likedBtn.classList.contains("is-liked")) {
        count++;
        likeCounter.textContent = count;
    } else {
        count--;
        likeCounter.textContent = count;
    }
})

/* ------ LEVEL 3 ------ */
const profileForm = document.querySelector("#edit-form");
const skillsList = document.querySelector("#skills");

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


    // New Skill Update 
    const addSkills = profileForm.querySelector("#add-skill-btn");
    // console.log(`${addSkills} Button CLicked`);