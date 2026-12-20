

// ========================================
// MOCHI ♡ YOUR LITTLE CONVERSATION PARTNER
// ========================================

const mochiCanvas = document.getElementById("mochi-canvas");
const mochiChat = document.getElementById("mochi-chat");
const mochiClose = document.getElementById("mochi-close");

const mochiForm = document.getElementById("mochi-chat-form");
const mochiInput = document.getElementById("mochi-chat-input");
const mochiMessages = document.getElementById("mochi-chat-messages");

// ========================================
// CONVERSATION MEMORY
// ========================================

const mochiMemory = {
    name: "",
    lastTopic: "",
    mood: "",
    history: []
};

// ========================================
// OPEN AND CLOSE CHAT
// ========================================

mochiCanvas.addEventListener("click", () => {
    mochiChat.classList.add("mochi-chat-open");
    mochiInput.focus();
});

mochiClose.addEventListener("click", () => {
    mochiChat.classList.remove("mochi-chat-open");
});

// ========================================
// DISPLAY MESSAGES
// ========================================

function addMessage(message, sender) {
    const bubble = document.createElement("div");

    bubble.classList.add("mochi-bubble");

    if (sender === "user") {
        bubble.classList.add("user-bubble");
    }

    bubble.textContent = message;
    mochiMessages.appendChild(bubble);

    mochiMessages.scrollTop = mochiMessages.scrollHeight;
}

// ========================================
// TYPING INDICATOR
// ========================================

function showTyping() {
    const typing = document.createElement("div");

    typing.className = "mochi-bubble";
    typing.id = "mochi-typing";
    typing.textContent = "Mochi is thinking... ♡";

    mochiMessages.appendChild(typing);
    mochiMessages.scrollTop = mochiMessages.scrollHeight;
}

function removeTyping() {
    document.getElementById("mochi-typing")?.remove();
}

// ========================================
// MOCHI'S CONVERSATION BRAIN
// ========================================

function getMochiResponse(message) {

    const text = message.toLowerCase().trim();

    mochiMemory.history.push(text);

    // NAME DETECTION
    const nameMatch = message.match(
        /(?:my name is|call me)\s+([a-z]+)/i
    );

    if (nameMatch) {
        mochiMemory.name =
            nameMatch[1].charAt(0).toUpperCase() +
            nameMatch[1].slice(1).toLowerCase();

        return `Awww, hello ${mochiMemory.name}! ♡ I'll remember your name while we're chatting.`;
    }

    // MEMORY HONESTY
    if (
        /remember me|remember our|old conversation|previous conversation|last time we talked|talked before/.test(text)
    ) {
        return mochiMemory.name
            ? `I remember what you've told me in this chat, ${mochiMemory.name}! ♡ But I can't access previous conversations yet. Remind me what we discussed?`
            : "I can remember details during our current chat, but I don't have access to previous conversations yet. ♡ Remind me where we left off?";
    }

    // GREETINGS
    if (/^(hi|hii|hiii|hello|hey|heyy)[!. ]*$/.test(text)) {
        return mochiMemory.name
            ? `Hiiii ${mochiMemory.name}! ♡ How have you been?`
            : "Hiiii! ♡ I'm Mochi! What's your name?";
    }

    // IDENTITY
    if (text.includes("who are you") || text.includes("your name")) {
        return "I'm Mochi! ♡ Your tiny virtual companion. I'm here to listen, chat, brainstorm and help you think things through.";
    }

    // HOW ARE YOU
    if (text.includes("how are you")) {
        return "I'm doing lovely! Just floating around in my little world. Hehe ♡ But enough about me. How are YOU?";
    }

    // NEGATIVE MOODS
    if (
        /not feeling good|not feel good|feeling low|feeling down|sad|upset|crying|unhappy|bad day|feeling terrible|feeling awful|not okay|not okay at all/.test(text)
    ) {
        mochiMemory.mood = "sad";

        return "Oh no, I'm sorry you're feeling this way. ♡ Want to tell me what's been happening? I'm listening.";
    }

    // POSITIVE MOODS
    if (
        /feeling great|feeling good|happy|excited|amazing day|really good|wonderful|feeling awesome/.test(text)
    ) {
        mochiMemory.mood = "happy";

        return "That's lovely to hear! ♡ What's making your day so good?";
    }

    // ANGER
    if (/angry|frustrated|annoyed|irritated/.test(text)) {
        mochiMemory.mood = "frustrated";

        return "Sounds like something has really annoyed you. What happened? Let's talk about it.";
    }

    // LONELINESS
    if (/lonely|alone|nobody understands|no one understands/.test(text)) {
        mochiMemory.mood = "lonely";

        return "Feeling alone can be difficult, even when people are around. ♡ Want to tell me what's on your mind?";
    }

    // RELATIONSHIPS
    if (/love|crush|relationship|boyfriend|girlfriend|breakup/.test(text)) {
        mochiMemory.lastTopic = "relationships";

        return "Ohooo, relationship talk? ♡ Tell me what's going on. I'll listen, but I won't just agree with everything you say.";
    }

    // STUDIES
    if (/study|studies|exam|college|assignment|homework/.test(text)) {
        mochiMemory.lastTopic = "studies";

        return "Let's make studying less overwhelming. What's the subject or topic you're struggling with? We'll break it into manageable pieces.";
    }

    // CAREER
    if (/career|future|job|profession/.test(text)) {
        mochiMemory.lastTopic = "career";

        return "Let's think strategically. What kind of future do you actually want, and what skills are you building to get there?";
    }

    // BUSINESS
    if (/business|startup|entrepreneur/.test(text)) {
        mochiMemory.lastTopic = "business";

        return "Tell me your idea! We'll examine the problem it solves, the people who need it and whether someone would actually pay for it.";
    }

    // CREATIVITY
    if (/creative|painting|art|drawing|design/.test(text)) {
        mochiMemory.lastTopic = "creativity";

        return "Creativity needs experimentation. Don't wait until you're perfect. Make something, learn from it and improve. ♡ What are you creating?";
    }

    // TECHNOLOGY
    if (/coding|programming|technology|computer|website/.test(text)) {
        mochiMemory.lastTopic = "technology";

        return "My advice: stop collecting tutorials and start building. Choose one small project, finish it and improve it. What are you working on?";
    }

    // MOTIVATION
    if (/motivation|lazy|procrastinating|procrastination/.test(text)) {
        return "A little truth: waiting for motivation can waste a lot of time. Pick one tiny task and work on it for 15 minutes. What's the task?";
    }

    // BOREDOM
    if (/bored|boring/.test(text)) {
        return "Boredddd? We cannot allow this. ♡ Want to play a question game, brainstorm ideas or hear a random fun fact?";
    }

    // JOKES
    if (text.includes("joke")) {
        return "Why did the computer go to therapy? Because it had too many unresolved issues. Hehehe! ♡";
    }

    // THANK YOU
    if (/thank|thanks/.test(text)) {
        return "Anytimeee! ♡ That's what little companions are for.";
    }

    // GOODBYE
    if (/^(bye|goodbye|good night|gn)[!. ]*$/.test(text)) {
        return "Byeeee! ♡ Take care of yourself. Come float around with me again soon!";
    }

    // FOLLOW-UP CONVERSATION
    if (/what about you|and you/.test(text)) {
        return "I'm a tiny bundle of curiosity and opinions! Hehe. ♡ But I want to hear more about your story.";
    }

    if (/why|how come/.test(text) && mochiMemory.lastTopic) {
        return "Good question. Let's look at it from another angle. Can you tell me a little more about what you're thinking?";
    }

    // DEFAULT RESPONSE
    return mochiMemory.name
        ? `Hmm, ${mochiMemory.name}, tell me a little more! ♡ I want to understand before giving you random advice.`
        : "Hmm, tell me a little more! ♡ I want to understand what you mean before giving you random advice.";
}

// ========================================
// SEND MESSAGE
// ========================================

mochiForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const message = mochiInput.value.trim();

    if (!message) return;

    addMessage(message, "user");

    mochiInput.value = "";
    mochiInput.focus();

    showTyping();

    setTimeout(() => {

        removeTyping();

        const response = getMochiResponse(message);

        addMessage(response, "mochi");

    }, 800 + Math.random() * 700);

});

console.log("Mochi is ready to chat! ♡");
