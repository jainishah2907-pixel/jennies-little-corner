
const noteInput = document.getElementById("note-input");
const saveNote = document.getElementById("save-note");
const notesList = document.getElementById("notes-list");

let notes = JSON.parse(localStorage.getItem("myNotes")) || [];

function displayNotes() {
    notesList.innerHTML = "";

    notes.forEach((note, index) => {
        const card = document.createElement("div");
        card.className = "note-card";

        const content = document.createElement("p");
        content.textContent = note;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete ♡";
        deleteButton.className = "delete-note";

        deleteButton.addEventListener("click", () => {
            notes.splice(index, 1);
            saveNotes();
        });

        card.appendChild(content);
        card.appendChild(deleteButton);
        notesList.appendChild(card);
    });
}

function saveNotes() {
    localStorage.setItem("myNotes", JSON.stringify(notes));
    displayNotes();
}

saveNote.addEventListener("click", () => {
    const note = noteInput.value.trim();

    if (note === "") return;

    notes.unshift(note);
    noteInput.value = "";
    saveNotes();
});

displayNotes();
