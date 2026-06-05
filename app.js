function generateResume() {

    let fullName = document.getElementById("fullName").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let linkedin = document.getElementById("linkedin").value;
    let address = document.getElementById("address").value;

    let degree = document.getElementById("degree").value;
    let institute = document.getElementById("institute").value;
    let passingYear = document.getElementById("passingYear").value;

    let company = document.getElementById("company").value;
    let experience = document.getElementById("experience").value;

    let objective = document.getElementById("objective").value;
    let skills = document.getElementById("skills").value;
    let projects = document.getElementById("projects").value;
    let languages = document.getElementById("languages").value;

    // =========================
    // STRING METHODS
    // =========================

    let words = fullName.toLowerCase().split(" ");

    for (let i = 0; i < words.length; i++) {

        words[i] =
            words[i].charAt(0).toUpperCase() +
            words[i].slice(1);

    }

    let formattedName = words.join(" ");

    let totalCharacters = fullName.length;

    let skillsArray = skills.split(",");
    let projectsArray = projects.split(",");
    let languagesArray = languages.split(",");

    let formattedSkills = skillsArray.join(" | ");
    let formattedProjects = projectsArray.join(" | ");
    let formattedLanguages = languagesArray.join(" | ");

    // =========================
    // MATH OBJECT
    // =========================

    let resumeId =
        Math.floor(Math.random() * 100000);

    let profileStrength =
        Math.floor(Math.random() * 21) + 80;

    let experienceScore =
        Math.round(experience * 10);

    // =========================
    // OUTPUT
    // =========================

    document.getElementById("rName").innerText =
        formattedName;

    document.getElementById("rEmail").innerText =
        "📧 " + email;

    document.getElementById("rPhone").innerText =
        "📱 " + phone;

    document.getElementById("rLinkedin").innerText =
        "🔗 " + linkedin;

    document.getElementById("rAddress").innerText =
        "📍 " + address;

    document.getElementById("resumeId").innerText =
        resumeId;

    document.getElementById("strength").innerText =
        profileStrength + "%";

    document.getElementById("rObjective").innerText =
        objective;

    document.getElementById("rEducation").innerHTML =
        `
        <strong>${degree}</strong><br>
        ${institute}<br>
        Passing Year: ${passingYear}
        `;

    document.getElementById("rExperience").innerHTML =
        `
        Company: ${company}<br>
        Experience: ${experience} Years<br>
        Experience Score: ${experienceScore}
        `;

    document.getElementById("rSkills").innerText =
        formattedSkills;

    document.getElementById("rProjects").innerText =
        formattedProjects;

    document.getElementById("rLanguages").innerText =
        formattedLanguages;

    // =========================
    // PHOTO PREVIEW
    // =========================

    let photo =
        document.getElementById("photo");

    if (photo.files.length > 0) {

        let reader = new FileReader();

        reader.onload = function (e) {

            document.getElementById(
                "previewImage"
            ).src = e.target.result;

        };

        reader.readAsDataURL(photo.files[0]);
    }

    // =========================
    // CONSOLE OUTPUT
    // Presentation ke liye
    // =========================

    console.log("Characters:", totalCharacters);
    console.log("Skills Count:", skillsArray.length);
    console.log("Projects Count:", projectsArray.length);
    console.log("Languages Count:", languagesArray.length);
}