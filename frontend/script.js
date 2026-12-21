async function checkURL() {

    const input = document.getElementById("urlInput");
    const resultElement = document.getElementById("result");
    const url = input.value.trim();

    if (!url) {
        resultElement.innerHTML = "<p>Please enter a URL to scan.</p>";
        input.focus();
        return;
    }

    if (!window.PHISHGUARD_API_BASE) {
        resultElement.innerHTML = "<p>Backend is not configured yet. Set the Render URL in frontend/config.js.</p>";
        return;
    }

    // Loading Animation
    resultElement.innerHTML = `
    
        <div class="loader"></div>
        <p>🔍 Scanning URL...</p>
    
    `;

    try {
        const response = await fetch(`${window.PHISHGUARD_API_BASE}/check`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                url: url
            })
        });

        if (!response.ok) {
            throw new Error(`Server returned ${response.status}`);
        }

        const data = await response.json();

        const color = data.status === "Phishing"
            ? "#ff4d4d"
            : "#7CFC00";

        const icon = data.status === "Phishing"
            ? "🚨"
            : "✅";

        resultElement.innerHTML = `
    
        <h2 style="color:${color};">
            ${icon} Status: ${data.status}
        </h2>

        <h3>
            Risk Score: ${data.score}
        </h3>

        <div style="margin-top:20px;">

            ${data.reasons.map(reason => `
                <p>⚠️ ${reason}</p>
            `).join("")}

        </div>

        `;
    } catch (error) {
        console.error("PhishGuard scan failed:", error);
        resultElement.innerHTML = "<p>Could not reach the PhishGuard backend. Please try again after the backend is deployed.</p>";
    }
}
