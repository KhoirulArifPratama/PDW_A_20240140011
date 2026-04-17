document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("adventureForm");

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            const nama = document.querySelector("input[type='text']").value;
            const role = document.querySelector("select").value;

            const spirit = document.querySelector("input[name='spirit']:checked")?.value || "Unknown";

            const skills = [];
            document.querySelectorAll("input[type='checkbox']:checked").forEach(cb => {
                skills.push(cb.value);
            });

            localStorage.setItem("nama", nama);
            localStorage.setItem("role", role);
            localStorage.setItem("spirit", spirit);
            localStorage.setItem("skills", JSON.stringify(skills));

            window.location.href = "profile.html";
        });
    }

    // LOAD PROFILE
    if (document.getElementById("namaDisplay")) {

        document.getElementById("namaDisplay").innerText =
            localStorage.getItem("nama") || "Unknown";

        document.getElementById("roleDisplay").innerText =
            "Class: " + localStorage.getItem("role");

        document.getElementById("spiritDisplay").innerText =
            "Spirit: " + localStorage.getItem("spirit");

        const skills = JSON.parse(localStorage.getItem("skills")) || [];
        document.getElementById("skillsDisplay").innerText =
            "Skills: " + skills.join(", ");

        // Avatar otomatis
        let avatar = "🧙";
        const role = localStorage.getItem("role");

        if (role === "Warrior") avatar = "⚔";
        if (role === "Archer") avatar = "🏹";
        if (role === "Priest") avatar = "✝";

        document.querySelector(".avatar").innerText = avatar;
    }

});