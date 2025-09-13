document.addEventListener("DOMContentLoaded", () => {
    const intro = document.getElementById("intro");
    const formContainer = document.getElementById("formContainer");

    if (intro) {
        setTimeout(() => {
            intro.style.display = "none";
            formContainer.classList.remove("hidden");
        }, 4000);
    }

    const form = document.getElementById("collegeForm");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const studentData = {
                class: document.getElementById("class").value,
                stream: document.getElementById("stream").value,
                caste: document.getElementById("caste").value,
                marks: parseFloat(document.getElementById("marks").value),
                location: document.getElementById("location").value.toLowerCase()
            };
            localStorage.setItem("studentData", JSON.stringify(studentData));
            window.location.href = "results.html";
        });
    }

    if (window.location.pathname.includes("results.html")) {
        const studentData = JSON.parse(localStorage.getItem("studentData"));
        fetch("colleges.json")
            .then(response => response.json())
            .then(colleges => {
                const resultsDiv = document.getElementById("results");
                const filtered = colleges.filter(c => 
                    c.stream.includes(studentData.stream) &&
                    c.caste.includes(studentData.caste) &&
                    studentData.marks >= c.minMarks &&
                    c.location.toLowerCase().includes(studentData.location)
                );
                if (filtered.length === 0) {
                    resultsDiv.innerHTML = "<p>No colleges found matching your criteria.</p>";
                } else {
                    filtered.forEach(c => {
                        const div = document.createElement("div");
                        div.className = "result-card";
                        div.innerHTML = `<h3>${c.name}</h3><p>Location: ${c.location}</p><p>Stream: ${c.stream.join(", ")}</p><p>Caste: ${c.caste.join(", ")}</p><p>Min Marks: ${c.minMarks}%</p>`;
                        resultsDiv.appendChild(div);
                    });
                }
            });
    }
});
