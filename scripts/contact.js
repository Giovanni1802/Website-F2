        const contactForm = document.getElementById('contactForm');
        const alertPlaceholder = document.getElementById('liveAlertPlaceholder');

        // Bootstrap alert aanmaken
        function appendAlert(message, type) {

            const wrapper = document.createElement('div');

            wrapper.innerHTML = `
                <div class="alert alert-${type} alert-dismissible fade show" role="alert">
                    ${message}
                    <button type="button"
                            class="btn-close"
                            data-bs-dismiss="alert"
                            aria-label="Sluiten">
                    </button>
                </div>
            `;

            alertPlaceholder.replaceChildren(wrapper);
        }

        // Formulier versturen
        contactForm.addEventListener('submit', function (event) {

            event.preventDefault();

            // Succesmelding tonen
            appendAlert('Bericht verstuurd', 'success');

            // Formulier leegmaken
            contactForm.reset();

        });