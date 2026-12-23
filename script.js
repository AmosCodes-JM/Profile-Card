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

const nameInput = profileForm.querySelector("#name-input");
const nameInputCheck = nameInput.value.trim()

const roleInput = profileForm.querySelector("#role-input");
const roleInputCheck = roleInput.value.trim();

const bioInput = profileForm.querySelector("#bio-input");
const bioInputCheck = bioInput.value.trim();

const skillInput = profileForm.querySelector("#skill-input");
const skillInputCheck = skillInput.value.trim();
const InputCheck = (element) => element.value.trim() 

// Card Updat
const addSkills = profileForm.querySelector("#add-skill-btn");
const userName = profileCard.querySelector("#name");
const role = profileCard.querySelector("#role");
const bio = profileCard.querySelector("#bio");
const skillsList = profileCard.querySelector("#skills");
const formMessage = profileForm.querySelector("#form-message");
const formMessageCheck = (errorMsg) => {
    formMessage.textContent = errorMsg;
}

const addRemoveSkills = () => {
    if (InputCheck(skillInput) !== "") {
        const skillTag = document.createElement("li");    
        skillsList.append(skillTag);
        skillTag.classList.add("skill-tag");
        skillTag.textContent = InputCheck(skillInput);
        formMessage.classList.remove("hidden");
    } else {
        formMessage.classList.add("hidden");
        formMessageCheck("Enter a skill");
    }
}

/*WORKING ON VALIDATING SKILLS BEFORE ADDING THE VALUE ON THE CARD NOT COMPLETED*/
addSkills.addEventListener("click", (e) => {
    const nameValue = nameInput.value.trim();
    const roleValue = roleInput.value.trim();
    const bioValue = bioInput.value.trim();
    
    userName.textContent = nameValue;
    role.textContent = roleValue;
    bio.textContent = bioValue;
    
    addRemoveSkills();
    // Routing Event Listener Clicks using `closest()`
    const enterKey = e.target.closest("#add-skill-btn");
    if (!enterKey) return

    if (e.key === "Enter") {
        console.log("Enter Key registered");
    }
    
    console.log(bioInput.value);
    nameInput.value = "";
    roleInput.value = "";
    bioInput.value = "";
    skillInput.value = "";
})
/*WORKING ON VALIDATING SKILLS BEFORE ADDING THE VALUE ON THE CARD NOT COMPLETED*/

const handleAddSkill = () => {
    addRemoveSkills();
}

addSkills.addEventListener("click", handleAddSkill);
addSkills.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleAddSkill();
})

// Blocking the Enter key from triggering a submit 
skillInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        e.preventDefault();
        handleAddSkill()
    }
})

profileForm.addEventListener("submit", (e) => {
    e.preventDefault();
    // Validation Functions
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
    if (nameInputCheck === "") {
        formMessageCheck ("Please enter your name");
        displayError(nameInput);
    } else {
        removeDisplayError(nameInput)
    }

    // Role Validation
    if (roleInputCheck === "") {
        formMessageCheck("Please enter your role");
        displayError(roleInput);
    } else {
        removeDisplayError(roleInput)
    }

    // Bio Info Validation  
    if (bioInputCheck === "") {
        formMessageCheck("Bio Information Needed")
        displayError(bioInput);
    } else {
        removeDisplayError(bioInput);
    }

    // Skill Info Validation
    if (skillInputCheck === "") {
        formMessageCheck("Please enter skill");
        displayError(skillInput);
    } else {
        removeDisplayError(skillInput);
    }
})


/* LEVEL: 4 
*  Additional Interactive Features
*/
// Combining both events into one element
profileCard.addEventListener("click", (e) => {
    // Routing Event Listenener Clicks using `closest()`
    const userSkils = e.target.closest(".skill-tag");
    const userSkillTag = profileCard.querySelector(".skill-tag");
    if (!userSkils) return;
    console.log("Skill Tag CLicked");
    // Remove Skill tag once clicked | Using one Listener on the list that catches each click 
    userSkillTag.remove();
})
