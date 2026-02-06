document.addEventListener("DOMContentLoaded", function () {

    const contactForms = document.querySelectorAll(".contact-form");

    // If no contact forms exist, exit safely
    if (!contactForms.length) {
        return;
    }

    contactForms.forEach(form => {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            // Remove existing alert (form-specific)
            const existingAlert = form.querySelector(".contact-alert");
            if (existingAlert) {
                existingAlert.remove();
            }

            const formData = new FormData(form);

            fetch(form.action, {
                method: "POST",
                headers: {
                    "X-Requested-With": "XMLHttpRequest",
                    "X-CSRFToken": getCSRFToken()
                },
                body: formData
            })
            .then(response => {
                return response.json().catch(() => {
                    throw new Error("Invalid server response");
                });
            })
            .then(data => {

                const alertDiv = document.createElement("div");
                alertDiv.classList.add(
                    "alert",
                    "alert-success",
                    "mt-3",
                    "contact-alert"
                );

                if (data.success) {
                    alertDiv.innerHTML = `
                        <strong>Thank you!</strong><br>
                        ${data.message || "Your message has been sent successfully."}
                    `;

                    // Animate form out
                    form.classList.add("opacity-75");
                    form.style.transition = "opacity 0.4s ease";

                    form.prepend(alertDiv);

                    // Reset form fields
                    setTimeout(() => {
                        form.reset();
                    }, 300);

                    // Auto-close modal if inside one
                    const modalElement = form.closest(".modal");
                    if (modalElement) {
                        setTimeout(() => {
                            const modalInstance =
                                bootstrap.Modal.getOrCreateInstance(modalElement);
                            modalInstance.hide();
                        }, 1500);
                    }

                } else {
                    alertDiv.classList.remove("alert-success");
                    alertDiv.classList.add("alert-danger");
                    alertDiv.textContent =
                        data.error || "Something went wrong. Please try again.";

                    form.prepend(alertDiv);
                }
            })
            .catch(() => {
                const alertDiv = document.createElement("div");
                alertDiv.classList.add(
                    "alert",
                    "alert-danger",
                    "mt-3",
                    "contact-alert"
                );
                alertDiv.textContent =
                    "Server error. Please try again later.";

                form.prepend(alertDiv);
            });
        });
    });

});

/* =========================
   CSRF TOKEN HELPER
========================= */
function getCSRFToken() {
    const name = "csrftoken";
    const cookies = document.cookie.split(";");

    for (let cookie of cookies) {
        cookie = cookie.trim();
        if (cookie.startsWith(name + "=")) {
            return cookie.substring(name.length + 1);
        }
    }
    return "";
}
