async function checkPassword() {

    const password = document.getElementById("password").value;

    const response = await fetch("/check", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({password: password})
    });

    const data = await response.json();

    if (!response.ok) {
        alert(data.error);
        return;
    }

    document.getElementById("strength").innerText =
        "Strength: " + data.strength;

    document.getElementById("strength-bar").style.width =
        (data.score / 5 * 100) + "%";

    const colors = {
        "Weak": "#ef4444",
        "Medium": "#f59e0b",
        "Strong": "#3b82f6",
        "Very Strong": "#22c55e"
    };

    document.getElementById("strength-bar").style.background =
        colors[data.strength];

    const suggestions = document.getElementById("suggestions");

    if (data.suggestions.length === 0) {
        suggestions.innerHTML = "Excellent! All basic checks passed.";
    } else {
        suggestions.innerHTML =
            "<b>Suggestions:</b><br>" +
            data.suggestions.map(item => "• " + item).join("<br>");
    }
}


// SHOW / HIDE PASSWORD

function togglePassword() {

    const input = document.getElementById("password");

    input.type = input.type === "password" ? "text" : "password";
}


// MEMORABLE PASSWORD GENERATOR

async function generatePassword() {

    const keyword = document.getElementById("keyword").value.trim();

    if (!keyword) {
        alert("Please enter a word first!");
        return;
    }

    const response = await fetch(
        "/generate?word=" + encodeURIComponent(keyword)
    );

    const data = await response.json();

    if (!response.ok) {
        alert(data.error);
        return;
    }

    document.getElementById("generated").innerText =
        "Generated Password: " + data.password;

    // Make generated password available in the password checker
    
    document.getElementById("copy-btn").hidden = false;
}


// COPY GENERATED PASSWORD

async function copyPassword() {

    const text = document.getElementById("generated").innerText
        .replace("Generated Password: ", "");

    await navigator.clipboard.writeText(text);

    const button = document.getElementById("copy-btn");

    button.innerText = "Copied Successfully ✓";

    setTimeout(() => {
        button.innerText = "Copy Password";
    }, 2000);
}