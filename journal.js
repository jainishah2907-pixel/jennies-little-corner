
// LOAD SAVED DATA

let diaryEntries = JSON.parse(localStorage.getItem("journalDiary")) || [];
let stickyNotes = JSON.parse(localStorage.getItem("journalSticky")) || [];
let memories = JSON.parse(localStorage.getItem("journalMemories")) || [];

let savedMood = JSON.parse(localStorage.getItem("journalMood")) || null;


// HELPER: GET TODAY'S DATE

function getToday() {
    return new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}


// HELPER: CREATE DELETE BUTTON

function createDeleteButton(onDelete) {
    const button = document.createElement("button");

    button.textContent = "Remove ♡";
    button.className = "delete-button";

    button.addEventListener("click", onDelete);

    return button;
}


// MOOD TRACKER

const moodButtons = document.querySelectorAll(".mood-btn");
const moodMessage = document.getElementById("mood-message");

function showMood() {
    moodButtons.forEach(button => {
        button.classList.toggle(
            "selected",
            button.dataset.mood === savedMood?.mood
        );
    });

    if (savedMood) {
        moodMessage.textContent =
            `Today's mood: ${savedMood.mood} ♡ (${savedMood.date})`;
    }
}

moodButtons.forEach(button => {
    button.addEventListener("click", () => {
        savedMood = {
            mood: button.dataset.mood,
            date: getToday()
        };

        localStorage.setItem(
            "journalMood",
            JSON.stringify(savedMood)
        );

        showMood();
    });
});

showMood();


// DEAR DIARY

const diaryForm = document.getElementById("diary-form");
const diaryTitle = document.getElementById("diary-title");
const diaryText = document.getElementById("diary-text");
const diaryList = document.getElementById("diary-list");

diaryForm.addEventListener("submit", event => {
    event.preventDefault();

    const title = diaryTitle.value.trim();
    const text = diaryText.value.trim();

    if (!title || !text) {
        alert("Write a title and your diary entry first ♡");
        return;
    }

    diaryEntries.unshift({
        title: title,
        text: text,
        date: getToday()
    });

    localStorage.setItem(
        "journalDiary",
        JSON.stringify(diaryEntries)
    );

    diaryTitle.value = "";
    diaryText.value = "";

    displayDiary();
});

function displayDiary() {
    diaryList.innerHTML = "";

    diaryEntries.forEach((entry, index) => {
        const card = document.createElement("div");
        card.className = "diary-entry";

        const title = document.createElement("h3");
        title.textContent = entry.title;

        const date = document.createElement("span");
        date.className = "entry-date";
        date.textContent = entry.date;

        const text = document.createElement("p");
        text.textContent = entry.text;

        const remove = createDeleteButton(() => {
            diaryEntries.splice(index, 1);

            localStorage.setItem(
                "journalDiary",
                JSON.stringify(diaryEntries)
            );

            displayDiary();
        });

        card.append(title, date, text, remove);
        diaryList.appendChild(card);
    });
}

displayDiary();


// STICKY NOTES

const stickyForm = document.getElementById("sticky-form");
const stickyInput = document.getElementById("sticky-input");
const stickyColor = document.getElementById("sticky-color");
const stickyList = document.getElementById("sticky-list");

stickyForm.addEventListener("submit", event => {
    event.preventDefault();

    const text = stickyInput.value.trim();

    if (!text) return;

    stickyNotes.unshift({
        text: text,
        color: stickyColor.value,
        date: getToday()
    });

    localStorage.setItem(
        "journalSticky",
        JSON.stringify(stickyNotes)
    );

    stickyInput.value = "";

    displayStickyNotes();
});

function displayStickyNotes() {
    stickyList.innerHTML = "";

    stickyNotes.forEach((note, index) => {
        const card = document.createElement("div");

        card.className = `sticky-note ${note.color}`;

        const date = document.createElement("small");
        date.textContent = note.date;

        const text = document.createElement("p");
        text.textContent = note.text;

        const remove = createDeleteButton(() => {
            stickyNotes.splice(index, 1);

            localStorage.setItem(
                "journalSticky",
                JSON.stringify(stickyNotes)
            );

            displayStickyNotes();
        });

        card.append(date, text, remove);
        stickyList.appendChild(card);
    });
}

displayStickyNotes();


// MEMORY WALL


/* MEMORY WALL WITH PHOTO UPLOAD */

const memoryForm = document.getElementById("memory-form");
const memoryTitle = document.getElementById("memory-title");
const memoryText = document.getElementById("memory-text");
const memoryImage = document.getElementById("memory-image");
memoryImage.addEventListener("change", function() {
    alert("Photo selected successfully!");
});
// SHOW PHOTO PREVIEW
memoryImage.addEventListener("change", () => {
    let oldPreview = document.getElementById("photo-preview");

    if (oldPreview) {
        oldPreview.remove();
    }

    const file = memoryImage.files[0];

    if (!file) return;

    const preview = document.createElement("img");
    preview.id = "photo-preview";
    preview.src = URL.createObjectURL(file);
    preview.style.width = "100%";
    preview.style.maxHeight = "220px";
    preview.style.objectFit = "cover";
    preview.style.borderRadius = "12px";
    preview.style.marginTop = "10px";

    memoryImage.insertAdjacentElement("afterend", preview);
});
const memoryList = document.getElementById("memory-list");

// Compress photos so they take less browser storage
function compressPhoto(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = event => {
            const image = new Image();

            image.onload = () => {
                const canvas = document.createElement("canvas");

                const maxWidth = 900;
                const scale = Math.min(1, maxWidth / image.width);

                canvas.width = image.width * scale;
                canvas.height = image.height * scale;

                const context = canvas.getContext("2d");
                context.drawImage(image, 0, 0, canvas.width, canvas.height);

                resolve(canvas.toDataURL("image/jpeg", 0.7));
            };

            image.onerror = reject;
            image.src = event.target.result;
        };

        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

// SAVE MEMORY
memoryForm.addEventListener("submit", async event => {
    event.preventDefault();

    const title = memoryTitle.value.trim();
    const text = memoryText.value.trim();
    const file = memoryImage.files[0];

    if (!title || !text) {
        alert("Add a title and a little description ♡");
        return;
    }

    try {
        let photo = "";

        if (file) {
            if (!file.type.startsWith("image/")) {
                alert("Please choose an image file.");
                return;
            }

            photo = await compressPhoto(file);
        }

        memories.unshift({
            title: title,
            text: text,
            date: getToday(),
            image: photo
        });

        localStorage.setItem(
            "journalMemories",
            JSON.stringify(memories)
        );

        memoryForm.reset();
        displayMemories();

    } catch (error) {
        alert("Couldn't save this photo. Try a smaller image or remove some old memories.");
    }
});


// DISPLAY MEMORIES
function displayMemories() {
    memoryList.innerHTML = "";

    memories.forEach((memory, index) => {
        const card = document.createElement("div");
        card.className = "memory-card";

        if (memory.image) {
            const photo = document.createElement("img");
            photo.src = memory.image;
            photo.className = "memory-photo";
            photo.alt = memory.title;

            card.appendChild(photo);
        } else {
            const placeholder = document.createElement("div");
            placeholder.className = "memory-photo-placeholder";
            placeholder.textContent = "♡";

            card.appendChild(placeholder);
        }

        const title = document.createElement("h3");
        title.textContent = memory.title;

        const date = document.createElement("small");
        date.textContent = memory.date;

        const text = document.createElement("p");
        text.textContent = memory.text;

        const remove = createDeleteButton(() => {
            memories.splice(index, 1);

            localStorage.setItem(
                "journalMemories",
                JSON.stringify(memories)
            );

            displayMemories();
        });

        card.append(title, date, text, remove);
        memoryList.appendChild(card);
    });
}

displayMemories();
