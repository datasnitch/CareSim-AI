
// ==========================================
// CARESIM AI - FRONTEND JAVASCRIPT
// ==========================================

const chatArea = document.getElementById("chatArea");
const messageInput = document.getElementById("messageInput");
const sendButton = document.getElementById("sendButton");
const micButton = document.getElementById("micButton");
const endSessionButton = document.getElementById("endSessionButton");

let isWaiting = false;
let isListening = false;
let isPaused = false;
let isEndingSession = false;
let autoSendVoice = false;

let recognition = null;
let currentUtterance = null;


// ==========================================
// DISPLAY CHAT MESSAGES
// ==========================================

function addMessage(sender, message) {

    if (!chatArea) return;

    const messageElement = document.createElement("div");
    messageElement.classList.add("message");

    if (sender === "Margaret") {
        messageElement.classList.add("resident-message");
    } else {
        messageElement.classList.add("student-message");
    }

    const avatar = document.createElement("div");
    avatar.classList.add("message-avatar");
    avatar.textContent = sender === "Margaret" ? "M" : "S";

    const content = document.createElement("div");
    content.classList.add("message-content");

    const senderName = document.createElement("span");
    senderName.classList.add("sender");
    senderName.textContent = sender;

    const messageText = document.createElement("p");
    messageText.textContent = message;

    content.appendChild(senderName);
    content.appendChild(messageText);

    messageElement.appendChild(avatar);
    messageElement.appendChild(content);

    chatArea.appendChild(messageElement);
    chatArea.scrollTop = chatArea.scrollHeight;
}


// ==========================================
// UPDATE CONTROLS
// ==========================================

function updateControls() {

    if (sendButton) {
        sendButton.disabled =
            isWaiting || isListening || isPaused || isEndingSession;
    }

    if (micButton) {
        micButton.disabled =
            isWaiting || isPaused || isEndingSession;
    }

    if (messageInput) {
        messageInput.disabled =
            isPaused || isEndingSession;
    }

    if (endSessionButton) {
        endSessionButton.disabled = isEndingSession;
    }
}


// ==========================================
// STOP MARGARET'S SPEECH
// ==========================================

function stopMargaretSpeaking() {

    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }

    currentUtterance = null;
}


// ==========================================
// MARGARET'S VOICE OUTPUT
// ==========================================

function speakMessage(message) {

    if (!("speechSynthesis" in window)) {
        return;
    }

    stopMargaretSpeaking();

    const speech = new SpeechSynthesisUtterance(message);

    currentUtterance = speech;

    speech.lang = "en-IN";
    speech.rate = 0.9;
    speech.pitch = 1;
    speech.volume = 1;

    const voices = window.speechSynthesis.getVoices();

    const selectedVoice =
        voices.find(voice =>
            voice.lang.toLowerCase() === "en-in"
        ) ||
        voices.find(voice =>
            voice.lang.toLowerCase().startsWith("en")
        );

    if (selectedVoice) {
        speech.voice = selectedVoice;
    }

    speech.onend = function () {

        if (currentUtterance === speech) {
            currentUtterance = null;
        }
    };

    speech.onerror = function (event) {

        console.error("Speech output error:", event.error);

        if (currentUtterance === speech) {
            currentUtterance = null;
        }
    };

    window.speechSynthesis.resume();
    window.speechSynthesis.speak(speech);
}


// ==========================================
// TYPING INDICATOR
// ==========================================

function showTyping() {

    removeTyping();

    if (!chatArea) return;

    const typing = document.createElement("div");
    typing.id = "typingIndicator";
    typing.classList.add("message", "resident-message");

    const content = document.createElement("div");
    content.classList.add("message-content");
    content.textContent = "Margaret is thinking...";

    typing.appendChild(content);
    chatArea.appendChild(typing);

    chatArea.scrollTop = chatArea.scrollHeight;
}


function removeTyping() {

    const typing = document.getElementById("typingIndicator");

    if (typing) {
        typing.remove();
    }
}


// ==========================================
// SEND MESSAGE TO GEMINI
// ==========================================

async function sendMessage() {

    if (!messageInput) return;

    const message = messageInput.value.trim();

    if (
        !message ||
        isWaiting ||
        isListening ||
        isPaused ||
        isEndingSession
    ) {
        return;
    }

    isWaiting = true;

    stopMargaretSpeaking();

    addMessage("You", message);

    messageInput.value = "";
    messageInput.placeholder = "Margaret is thinking...";

    updateControls();
    showTyping();

    try {

        const response = await fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ message })
        });

        const data = await response.json();

        removeTyping();

        if (!response.ok) {

            addMessage(
                "System",
                data.error || "Something went wrong. Please try again."
            );

            return;
        }

        if (data.reply) {

            addMessage("Margaret", data.reply);

            if (!data.paused) {
                speakMessage(data.reply);
            }
        }

        // Student wellbeing safety pause
        if (data.paused) {

            isPaused = true;
            autoSendVoice = false;

            stopMargaretSpeaking();

            if (recognition && isListening) {
                recognition.abort();
            }

            messageInput.placeholder =
                "Session paused. Please speak with your trainer.";

            updateControls();

            return;
        }

    } catch (error) {

        removeTyping();

        addMessage(
            "System",
            "Unable to connect to the server. Please try again."
        );

        console.error("Chat error:", error);

    } finally {

        isWaiting = false;

        if (!isPaused && !isEndingSession) {
            messageInput.placeholder =
                "Type your response to Margaret...";
        }

        updateControls();
    }
}


// ==========================================
// TEXT INPUT EVENTS
// ==========================================

if (sendButton) {
    sendButton.addEventListener("click", sendMessage);
}

if (messageInput) {

    messageInput.addEventListener("keydown", function (event) {

        if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            sendMessage();
        }
    });
}


// ==========================================
// VOICE INPUT
// ==========================================

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

if (SpeechRecognition && micButton) {

    recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;


    // Microphone starts listening
    recognition.onstart = function () {

        isListening = true;
        autoSendVoice = false;

        micButton.textContent = "🔴";

        if (messageInput) {
            messageInput.placeholder = "Listening... Speak now.";
        }

        updateControls();
    };


    // Convert speech into text
    recognition.onresult = function (event) {

        let spokenText = "";

        for (let i = 0; i < event.results.length; i++) {

            if (event.results[i].isFinal) {
                spokenText += event.results[i][0].transcript + " ";
            }
        }

        spokenText = spokenText.trim();

        if (spokenText && messageInput) {

            messageInput.value = spokenText;
            autoSendVoice = true;

            messageInput.placeholder =
                "Sending your message to Margaret...";

            recognition.stop();
        }
    };


    // Handle microphone errors
    recognition.onerror = function (event) {

        console.error("Voice recognition error:", event.error);

        autoSendVoice = false;

        if (event.error === "not-allowed") {

            alert("Please allow microphone access in Chrome.");

        } else if (event.error === "audio-capture") {

            alert("No microphone detected. Please check your microphone.");

        } else if (
            event.error !== "no-speech" &&
            event.error !== "aborted"
        ) {

            alert("Voice recognition failed. Please try again.");
        }
    };


    // Recognition finished
    recognition.onend = function () {

        isListening = false;
        micButton.textContent = "🎙";

        updateControls();

        // Automatically send the recognized voice message
        if (autoSendVoice && !isPaused && !isEndingSession) {

            autoSendVoice = false;

            setTimeout(function () {
                sendMessage();
            }, 300);

            return;
        }

        if (!isPaused && !isEndingSession && messageInput) {
            messageInput.placeholder =
                "Type your response to Margaret...";
        }

        updateControls();
    };


    // Microphone button
    micButton.addEventListener("click", function () {

        if (isWaiting || isPaused || isEndingSession) {
            return;
        }

        if (isListening) {
            recognition.stop();
            return;
        }

        stopMargaretSpeaking();

        try {
            recognition.start();
        } catch (error) {
            console.error("Could not start microphone:", error);
        }
    });

} else if (micButton) {

    micButton.addEventListener("click", function () {

        alert(
            "Voice recognition is not supported. Please use Google Chrome."
        );
    });
}


// ==========================================
// END SESSION AND GENERATE FEEDBACK
// ==========================================

async function endPracticeSession() {

    if (isEndingSession || isWaiting || isPaused) {
        return;
    }

    const confirmed = window.confirm(
        "Are you sure you want to end this practice session and generate your feedback report?"
    );

    if (!confirmed) {
        return;
    }

    isEndingSession = true;

    autoSendVoice = false;

    stopMargaretSpeaking();

    // Stop microphone if it is active
    if (recognition && isListening) {
        recognition.abort();
    }

    updateControls();

    if (endSessionButton) {
        endSessionButton.textContent = "Generating Feedback...";
    }

    try {

        const response = await fetch("/end-session", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            }
        });

        const data = await response.json();

        if (!response.ok) {

            throw new Error(
                data.error || "Unable to generate feedback."
            );
        }

        if (!data.success || !data.report_id) {
            throw new Error("The feedback report could not be created.");
        }

        // Open the actual feedback.html page.
        // This allows Flask/Jinja and style.css to render it.
        window.location.href =
            "/feedback/" + encodeURIComponent(data.report_id);

    } catch (error) {

        console.error("End session error:", error);

        alert(
            error.message ||
            "Unable to generate feedback. Please try again."
        );

        isEndingSession = false;

        if (endSessionButton) {
            endSessionButton.textContent = "End Session";
        }

        updateControls();
    }
}


// ==========================================
// END SESSION BUTTON
// ==========================================

if (endSessionButton) {

    endSessionButton.addEventListener(
        "click",
        endPracticeSession
    );

} else {

    console.error(
        "End Session button not found. Check the HTML ID."
    );
}


// ==========================================
// INITIALIZE
// ==========================================

updateControls();
