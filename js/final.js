const learnButton = document.getElementById("learnButton");

if (learnButton) {
    learnButton.addEventListener("click", function() {
        document.getElementById("learnMessage").textContent =
        "GreenTech Solutions helps businesses build a cleaner and more sustainable future.";
    });
}

const searchButton = document.getElementById("searchButton");

if (searchButton) {
    searchButton.addEventListener("click", function() {

        let search = document.getElementById("serviceSearch").value.toLowerCase();

        if (search.includes("energy")) {
            document.getElementById("searchResult").textContent =
            "Energy-efficient devices help reduce power usage.";
        }

        else if (search.includes("recycling")) {
            document.getElementById("searchResult").textContent =
            "Smart recycling systems improve waste management.";
        }

        else if (search.includes("carbon")) {
            document.getElementById("searchResult").textContent =
            "Carbon tracking software measures environmental impact.";
        }

        else {
            document.getElementById("searchResult").textContent =
            "No matching service found.";
        }
    });
}

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        document.getElementById("formResponse").textContent =
        "Thank you! Your message has been submitted.";
    });
}