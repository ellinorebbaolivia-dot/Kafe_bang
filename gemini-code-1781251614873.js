document.addEventListener("DOMContentLoaded", function () {
    console.log("Kafé Bang - Analysskript initierat.");

    // 1. Funktion för att hämta UTM-parametrar från URL:en
    function getUrlParam(param) {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get(param);
    }

    // Spara ner UTM-taggar i SessionStorage om de existerar i URL:en
    const utmParams = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
    utmParams.forEach(param => {
        const value = getUrlParam(param);
        if (value) {
            sessionStorage.setItem(param, value);
            console.log(`Sparade UTM-tagg i session: ${param} = ${value}`);
        }
    });

    // 2. Automatiskt tillägg av sparade UTM-parametrar på alla interna formulär
    const forms = document.querySelectorAll("form");
    forms.forEach(form => {
        utmParams.forEach(param => {
            const savedValue = sessionStorage.getItem(param);
            if (savedValue) {
                // Skapa ett dolt input-fält om det inte redan finns
                if (!form.querySelector(`input[name="${param}"]`)) {
                    const hiddenInput = document.createElement("input");
                    hiddenInput.type = "hidden";
                    hiddenInput.name = param;
                    hiddenInput.value = savedValue;
                    form.appendChild(hiddenInput);
                }
            }
        });

        // Event listener för att logga/spåra formulärinskick i konsolen (för testning)
        form.addEventListener("submit", function(e) {
            const formIdentifier = form.getAttribute("data-analytics-form") || "okänt_formulär";
            console.log(`Formulär skickat (${formIdentifier}). Skickar data till tack-sidan...`);
        });
    });
});