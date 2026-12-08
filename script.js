function toggleImageInput() {
    var imageInput = document.getElementById("image-input");
    imageInput.click();
}

async function handleImageUpload(event) {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file) return;
    const status = document.getElementById('upload-status');
    if (!['image/png', 'image/jpeg', 'image/webp', 'image/gif'].includes(file.type) || file.size > 5 * 1024 * 1024) {
        status.textContent = 'Choose a PNG, JPEG, WebP or GIF image up to 5 MB.';
        return;
    }
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.src = url;
    try {
        await image.decode();
        if (image.naturalWidth * image.naturalHeight > 25000000) throw new Error('Image too large');
        displayImage(image, file.name);
        status.textContent = 'Image added locally. Nothing was uploaded.';
        sendImageResponse();
    } catch {
        status.textContent = 'This image could not be opened. Choose a valid image up to 25 megapixels.';
    } finally {
        URL.revokeObjectURL(url);
    }
}

function displayMessage(message, isUser) {
    var chatOutput = document.getElementById("chat-output");

    var messageContainer = document.createElement("div");
    messageContainer.classList.add(
        "message-container",
        isUser ? "user-message-container" : "response-message-container"
    );

    var messageElement = document.createElement("div");
    messageElement.classList.add(
        "message",
        isUser ? "user-message" : "response-message"
    );

    if (typeof message === "object") {
        var imageElement = document.createElement("img");
        imageElement.classList.add("chat-image");
        imageElement.src = message.image;
        messageElement.appendChild(imageElement);

        var textElement = document.createElement("div");
        textElement.textContent = message.text;
        messageElement.appendChild(textElement);
    } else {
        messageElement.textContent = message;
    }

    messageContainer.appendChild(messageElement);
    chatOutput.appendChild(messageContainer);

    chatOutput.scrollTop = chatOutput.scrollHeight;
}

function displayTextMessage(messageText) {
    const chatOutput = document.getElementById("chat-output");

    const messageContainer = document.createElement("div");
    messageContainer.classList.add("message-container", "user-message-container");

    const textMessageElement = document.createElement("div");
    textMessageElement.classList.add("message", "user-message");
    textMessageElement.textContent = messageText;

    messageContainer.appendChild(textMessageElement);
    chatOutput.appendChild(messageContainer);

    chatOutput.scrollTop = chatOutput.scrollHeight;
}

function displayImage(imageElement, name) {
    const chatOutput = document.getElementById('chat-output');
    const messageContainer = document.createElement('div');
    messageContainer.classList.add('message-container', 'user-message-container');
    imageElement.classList.add('message', 'user-message', 'chat-image');
    imageElement.alt = name;
    messageContainer.appendChild(imageElement);
    chatOutput.appendChild(messageContainer);
    chatOutput.scrollTop = chatOutput.scrollHeight;
}

function sendImageResponse() {
    var chatOutput = document.getElementById("chat-output");

    setTimeout(function () {
        var responseContainer = document.createElement("div");
        responseContainer.classList.add(
            "message-container",
            "response-message-container"
        );

        var responseMessageElement = document.createElement("div");
        responseMessageElement.classList.add("message", "response-message");
        responseMessageElement.textContent = "Demo reply: image received locally. No image analysis is performed.";

        responseContainer.appendChild(responseMessageElement);
        chatOutput.appendChild(responseContainer);

        chatOutput.scrollTop = chatOutput.scrollHeight;
    }, 1000);
}

function sendMessage() {
    var messageInput = document.getElementById("message-input");
    var chatOutput = document.getElementById("chat-output");

    var messageText = messageInput.value.trim();

    if (messageText !== "") {
        var messageContainer = document.createElement("div");
        messageContainer.classList.add(
            "message-container",
            "user-message-container"
        );

        var userMessageElement = document.createElement("div");
        userMessageElement.classList.add("message", "user-message");
        userMessageElement.textContent = messageText;

        messageContainer.appendChild(userMessageElement);
        chatOutput.appendChild(messageContainer);

        chatOutput.scrollTop = chatOutput.scrollHeight;

        sendTextResponse(messageText);

        messageInput.value = "";
    }
}

function sendTextResponse(userMessage) {
    var chatOutput = document.getElementById("chat-output");

    setTimeout(function () {
        var responseContainer = document.createElement("div");
        responseContainer.classList.add(
            "message-container",
            "response-message-container"
        );

        var responseMessageElement = document.createElement("div");
        responseMessageElement.classList.add("message", "response-message");
        responseMessageElement.textContent = getResponse(userMessage);

        responseContainer.appendChild(responseMessageElement);
        chatOutput.appendChild(responseContainer);

        chatOutput.scrollTop = chatOutput.scrollHeight;
    }, 1000);
}

function getResponse(message) {
    return "Demo reply: this is a scripted conversation, not a live person or AI.";
}

// Native form submission supports keyboard users without duplicate key handlers.
document.getElementById('message-form').addEventListener('submit', (event) => {
    event.preventDefault();
    sendMessage();
    document.getElementById('message-input').focus();
});
document.getElementById('attach-button').addEventListener('click', toggleImageInput);
document.getElementById('image-input').addEventListener('change', handleImageUpload);

document.querySelectorAll('.badge').forEach((button) => {
    button.addEventListener('click', () => {
        const input = document.getElementById('message-input');
        if (input.value.trim()) return; // Never overwrite an existing draft.
        input.value = button.textContent;
        input.focus();
    });
});
