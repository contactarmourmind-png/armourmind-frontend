// =============================
// WEBSITE SECURITY SCANNER
// =============================

async function runScan() {

    const inputField = document.getElementById("scanInput");
    const resultBox = document.getElementById("scanResults");

    if (!inputField || !resultBox) return;

    const input = inputField.value.trim();

    if (!input) {
        resultBox.innerHTML = "Please enter a website URL.";
        return;
    }

    resultBox.innerHTML = "Scanning website...";

    try {

        const response = await fetch(`/api/scan?url=${encodeURIComponent(input)}`);
        const data = await response.json();

        if (data.error) {
            resultBox.innerHTML = data.error;
            return;
        }

        resultBox.innerHTML = `
        <div class="scan-result">
            <p><b>Content Security Policy:</b> ${data["Content-Security-Policy"] || "Not Found"}</p>
            <p><b>X Frame Options:</b> ${data["X-Frame-Options"] || "Not Found"}</p>
            <p><b>Strict Transport Security:</b> ${data["Strict-Transport-Security"] || "Not Found"}</p>
            <p><b>X Content Type Options:</b> ${data["X-Content-Type-Options"] || "Not Found"}</p>
            <p><b>Referrer Policy:</b> ${data["Referrer-Policy"] || "Not Found"}</p>
        </div>
        `;

    } catch (error) {

        console.error(error);
        resultBox.innerHTML = "Unable to scan this website.";

    }

}



// =============================
// AI CHATBOT API CALL
// =============================

async function sendMessage(message){

    try {

        const response = await fetch("http://127.0.0.1:8000/chat",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                message:message
            })
        });

        if(!response.ok){
            throw new Error("Server error");
        }

        const data = await response.json();

        return data.reply || "No response from AI.";

    } catch (error) {

        console.error(error);
        return "⚠️ AI assistant is currently unavailable.";

    }

}



// =============================
// HANDLE USER MESSAGE
// =============================

async function handleUserMessage(){

    const input = document.getElementById("chatInput");
    const messages = document.getElementById("chatMessages");

    if(!input || !messages) return;

    const message = input.value.trim();

    if(!message) return;


    // USER MESSAGE
    const userDiv = document.createElement("div");
    userDiv.className = "user-message";
    userDiv.innerText = message;

    messages.appendChild(userDiv);

    input.value = "";

    messages.scrollTop = messages.scrollHeight;



    // TYPING ANIMATION
    const typing = document.createElement("div");
    typing.className = "bot-message typing";

    typing.innerHTML = `
        <span class="dot"></span>
        <span class="dot"></span>
        <span class="dot"></span>
    `;

    messages.appendChild(typing);

    messages.scrollTop = messages.scrollHeight;



    // AI RESPONSE
    const reply = await sendMessage(message);

    typing.remove();



    // BOT MESSAGE
    const botDiv = document.createElement("div");
    botDiv.className = "bot-message";
    botDiv.innerText = reply;

    messages.appendChild(botDiv);

    messages.scrollTop = messages.scrollHeight;

}



// =============================
// ENTER KEY SUPPORT
// =============================

document.addEventListener("DOMContentLoaded", () => {

    const input = document.getElementById("chatInput");

    if(input){

        input.addEventListener("keydown", function(e){

            if(e.key === "Enter"){
                e.preventDefault();
                handleUserMessage();
            }

        });

    }

});



// =============================
// TOGGLE CHAT WINDOW
// =============================

function toggleChat(){

    const chat = document.getElementById("chatWindow");

    if(!chat) return;

    chat.classList.toggle("active");

}