
const canvas = document.getElementById("paintCanvas");
const ctx = canvas.getContext("2d");

const colorPicker = document.getElementById("brushColor");
const sizePicker = document.getElementById("brushSize");

let painting = false;
let erasing = false;
let selectedStamp = null;
let history = [];

// SET CANVAS SIZE
function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();

    canvas.width = rect.width;
    canvas.height = rect.height;

    ctx.lineCap = "round";
    ctx.lineJoin = "round";
}

resizeCanvas();

// GET MOUSE POSITION
function getPosition(event) {
    const rect = canvas.getBoundingClientRect();

    return {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top
    };
}

// START DRAWING OR PLACE STAMP
function startPainting(event) {
    const position = getPosition(event);

    // PLACE STAMP
    if (selectedStamp) {
        history.push(canvas.toDataURL());

        ctx.font = "34px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = colorPicker.value;

        ctx.fillText(selectedStamp, position.x, position.y);

        return;
    }

    // NORMAL BRUSH
    painting = true;
    history.push(canvas.toDataURL());

    ctx.beginPath();
    ctx.moveTo(position.x, position.y);
}

// DRAW
function draw(event) {
    if (!painting) return;

    const position = getPosition(event);

    ctx.lineWidth = sizePicker.value;
    ctx.strokeStyle = erasing ? "#ffffff" : colorPicker.value;

    ctx.lineTo(position.x, position.y);
    ctx.stroke();
}

// STOP DRAWING
function stopPainting() {
    painting = false;
    ctx.beginPath();
}

// CANVAS EVENTS
canvas.addEventListener("pointerdown", startPainting);
canvas.addEventListener("pointermove", draw);
canvas.addEventListener("pointerup", stopPainting);
canvas.addEventListener("pointerleave", stopPainting);

// ERASER BUTTON
document.getElementById("eraserBtn").onclick = function () {
    erasing = !erasing;
    selectedStamp = null;

    this.textContent = erasing ? "Brush" : "Eraser";
};

// CLEAR BUTTON
document.getElementById("clearBtn").onclick = function () {
    history.push(canvas.toDataURL());
    ctx.clearRect(0, 0, canvas.width, canvas.height);
};

// UNDO BUTTON
document.getElementById("undoBtn").onclick = function () {
    if (history.length === 0) return;

    const previous = new Image();
    previous.src = history.pop();

    previous.onload = function () {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(previous, 0, 0);
    };
};

// SAVE BUTTON
document.getElementById("saveBtn").onclick = function () {
    const link = document.createElement("a");
    link.download = "my-artwork.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
};

// PASTEL COLOUR BUTTONS
const colorButtons = document.querySelectorAll(".color-btn");

colorButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        colorPicker.value = this.dataset.color;

        selectedStamp = null;
        erasing = false;

        document.getElementById("eraserBtn").textContent = "Eraser";
    });
});

// CUTE CANVAS STAMPS
const stampButtons = document.querySelectorAll(".stamp-btn");

stampButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        selectedStamp = this.dataset.stamp;
        erasing = false;

        document.getElementById("eraserBtn").textContent = "Eraser";
    });
});
