function sendMessage() {
    let input = document.getElementById("userInput");
    let message = input.value.trim();

    if (message === "")
        return;

    addMessage(message, "user");

    let response = getBotResponse(message);

    setTimeout(() => {
        addMessage(response, "bot");
    }, 500);

    input.value = "";
}

function addMessage(text, sender) {
    let chatbox = document.getElementById("chatbox");
    let msg = document.createElement("div");

    msg.className = sender;
    msg.innerText = text;

    chatbox.appendChild(msg);
    chatbox.scrollTop = chatbox.scrollHeight;
}

function getBotResponse(input) {
    input = input.toLowerCase();

    if (input.includes("hello") || input.includes("hi")) {
        return "Hello! How can I help you?";
    }
    else if (input.includes("how are you")) {
        return "I'm just a bot, but I'm doing great!";
    }
    else if (input.includes("your name")) {
        return "I'm your static chatbot.";
    }
    else if (input.includes("help")) {
        return "You can ask me simple questions like hello, name, etc.";
    }
    else if (input.includes("bye")) {
        return "Goodbye! Have a nice day.";
    }
    else {
        return "Sorry, I don't understand that.";
    }
}

document.getElementById("userInput")
.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        sendMessage();
    }
});