
const translateBtn =
document.getElementById("translateBtn");

const swapBtn =
document.getElementById("swapBtn");

const copyBtn =
document.getElementById("copyBtn");



translateBtn.addEventListener(
"click",
translateText
);


swapBtn.addEventListener(
"click",
swapLanguages
);


copyBtn.addEventListener(
"click",
copyText
);




async function translateText() {

    const apiKey =
    document.getElementById("apiKey").value;

    const region =
    document.getElementById("region").value;

    const text =
    document.getElementById("inputText").value;

    const from =
    document.getElementById("fromLang").value;

    const to =
    document.getElementById("toLang").value;



    if (!apiKey || !region || !text) {

        alert(
        "Please enter API key, region and text!"
        );

        return;

    }



    const url =
    `https://api.cognitive.microsofttranslator.com/translate?api-version=3.0&from=${from}&to=${to}`;



    try {

        const response =
        await fetch(url, {

            method: "POST",

            headers: {

                "Ocp-Apim-Subscription-Key": apiKey,

                "Ocp-Apim-Subscription-Region": region,

                "Content-Type": "application/json"

            },

            body: JSON.stringify([
                { Text: text }
            ])

        });



        const data =
        await response.json();



        document.getElementById(
        "outputText"
        ).value =
        data[0].translations[0].text;

    }

    catch (error) {

        alert(
        "Translation failed. Check API key or region."
        );

        console.error(error);

    }

}



function swapLanguages() {

    const from =
    document.getElementById("fromLang");

    const to =
    document.getElementById("toLang");

    let temp =
    from.value;

    from.value =
    to.value;

    to.value =
    temp;

}



function copyText() {

    const output =
    document.getElementById("outputText");

    output.select();

    document.execCommand("copy");

    alert("Copied to clipboard!");

}