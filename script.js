const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const name = document.getElementById("name").value;

    const email = document.getElementById("email").value;

    const message = document.getElementById("message").value;

    try {

        const response = await fetch("http://localhost:5000/contact", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name,
                email,
                message
            })

        });

        const data = await response.json();

        document.getElementById("response-message").innerText =
        data.message;

        contactForm.reset();

    }

    catch (error) {

        document.getElementById("response-message").innerText =
        "Something went wrong";

        console.log(error);

    }

});