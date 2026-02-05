const btn = document.getElementById("generateBtn");
const cardsSection = document.getElementById("cardsSection");

btn.addEventListener("click", async () => {
    const name = document.getElementById("name").value.trim();
    const role = document.getElementById("role").value.trim();
    const bio = document.getElementById("bio").value.trim();
    const fileInput = document.getElementById("photoFile");
    const urlInput = document.getElementById("photoUrl").value.trim();

    if (!name || !role || !bio || (!fileInput.files.length && !urlInput)) {
        alert("Fill all fields and provide image (upload or URL)");
        return;
    }

    let imageSrc = "";

    // OFFLINE IMAGE
    if (fileInput.files.length) {
        imageSrc = await fileToBase64(fileInput.files[0]);
    }
    // ONLINE IMAGE
    else {
        try {
            imageSrc = await urlToBase64(urlInput);
        } catch {
            alert("Image URL blocked or invalid. Try another image.");
            return;
        }
    }

    const card = document.createElement("div");
    card.className = "profile-card";

    card.innerHTML = `
        <img src="${imageSrc}">
        <h3>${name}</h3>
        <span>${role}</span>
        <p>${bio}</p>
        <button class="download-btn">Download</button>
    `;

    cardsSection.appendChild(card);

    card.querySelector(".download-btn").addEventListener("click", () => {
        html2canvas(card).then(canvas => {
            const link = document.createElement("a");
            link.download = `${name}-profile.png`;
            link.href = canvas.toDataURL("image/png");
            link.click();
        });
    });

    // reset
    document.getElementById("name").value = "";
    document.getElementById("role").value = "";
    document.getElementById("bio").value = "";
    document.getElementById("photoFile").value = "";
    document.getElementById("photoUrl").value = "";
});

/* -------- helpers -------- */

function fileToBase64(file) {
    return new Promise(resolve => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.readAsDataURL(file);
    });
}

async function urlToBase64(url) {
    const response = await fetch(url, { mode: "cors" });
    const blob = await response.blob();

    return new Promise(resolve => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.readAsDataURL(blob);
    });
}
