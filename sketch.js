const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

/* CANVAS SIZE */

function resizeCanvas() {

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

}

resizeCanvas();

window.addEventListener(
    "resize",
    resizeCanvas
);

/* VARIABLES */
let startX, startY;
let snapshot;
let drawing = false;

let currentTool = "brush";

let history = [];

let historyStep = -1;
let brushType = "brush";

/* ELEMENTS */

const brushBtn =
document.getElementById("brush");

const eraserBtn =
document.getElementById("eraser");

const brushSize =
document.getElementById("brushSize");

const colorPicker =
document.getElementById("colorPicker");

const opacity =
document.getElementById("opacity");

const brushValue =
document.getElementById("brushValue");
const brushTypeSelect =
document.getElementById("brushType");

/* TOOL SELECTION */

const tools =
document.querySelectorAll(".tool");

tools.forEach(tool => {

    tool.addEventListener("click", () => {

        tools.forEach(btn => {

            btn.classList.remove(
                "active-tool"
            );

        });

        tool.classList.add(
            "active-tool"
        );

    });

});
const shapeButtons =
document.querySelectorAll(".shape-btn");

shapeButtons.forEach(btn => {

    btn.addEventListener(
        "click",
        () => {

            currentTool =
                btn.dataset.shape;

        }
    );

});
brushBtn.addEventListener(
    "click",
    () => {

        currentTool = "brush";

    }
);

eraserBtn.addEventListener(
    "click",
    () => {

        currentTool = "eraser";

    }
);

brushTypeSelect.addEventListener(
    "change",
    e => {
        brushType = e.target.value;
    }
);

/* DRAWING */

canvas.addEventListener(
    "mousedown",
    startDrawing
);

canvas.addEventListener(
    "mousemove",
    draw
);

canvas.addEventListener(
    "mouseup",
    stopDrawing
);

canvas.addEventListener(
    "mouseleave",
    stopDrawing
);

function startDrawing(e) {

    drawing = true;

    startX = e.offsetX;
    startY = e.offsetY;

    snapshot = ctx.getImageData(
        0,
        0,
        canvas.width,
        canvas.height
    );

    if (
        currentTool === "brush" ||
        currentTool === "eraser"
    ) {

        ctx.beginPath();

        ctx.moveTo(
            startX,
            startY
        );

    }

}

function draw(e) {

    if (!drawing) return;
ctx.lineCap = "round";
ctx.lineJoin = "round";

switch(brushType){

    case "brush":
        ctx.lineWidth = brushSize.value;
        ctx.globalAlpha = opacity.value / 100;
        break;

    case "calligraphy":
        ctx.lineWidth = brushSize.value * 2;
        ctx.lineCap = "square";
        ctx.globalAlpha = opacity.value / 100;
        break;

    case "airbrush":
        ctx.lineWidth = brushSize.value;
        ctx.globalAlpha = 0.15;
        break;

    case "marker":
        ctx.lineWidth = brushSize.value * 2;
        ctx.globalAlpha = 0.5;
        break;

    case "crayon":
        ctx.lineWidth = brushSize.value;
        ctx.globalAlpha = 0.7;
        break;

    case "watercolor":
        ctx.lineWidth = brushSize.value * 3;
        ctx.globalAlpha = 0.2;
        break;
}
    

    ctx.strokeStyle =
        currentTool === "eraser"
            ? "#ffffff"
            : colorPicker.value;

    if (
    currentTool === "brush" ||
    currentTool === "eraser"
) {

    if (brushType === "airbrush") {

        for (let i = 0; i < 15; i++) {

            const offsetX =
                (Math.random() - 0.5) *
                brushSize.value * 2;

            const offsetY =
                (Math.random() - 0.5) *
                brushSize.value * 2;

            ctx.beginPath();

            ctx.arc(
                e.offsetX + offsetX,
                e.offsetY + offsetY,
                1,
                0,
                Math.PI * 2
            );

            ctx.fillStyle =
                colorPicker.value;

            ctx.fill();
        }

    }

    else if (
        brushType === "marker"
    ) {

        ctx.lineWidth =
            brushSize.value * 3;

        ctx.globalAlpha = 0.5;

        ctx.lineTo(
            e.offsetX,
            e.offsetY
        );

        ctx.stroke();

    }

    else if (
        brushType === "watercolor"
    ) {

        ctx.lineWidth =
            brushSize.value * 4;

        ctx.globalAlpha = 0.1;

        ctx.lineTo(
            e.offsetX,
            e.offsetY
        );

        ctx.stroke();

    }

    else if (
        brushType === "calligraphy"
    ) {

        ctx.lineWidth =
            brushSize.value * 2;

        ctx.lineCap =
            "square";

        ctx.lineTo(
            e.offsetX,
            e.offsetY
        );

        ctx.stroke();

    }

    else {

        ctx.lineTo(
            e.offsetX,
            e.offsetY
        );

        ctx.stroke();

    }

    return;
}

    ctx.putImageData(
        snapshot,
        0,
        0
    );

    const width =
        e.offsetX - startX;

    const height =
        e.offsetY - startY;
console.log(currentTool);
    switch (currentTool) {

        case "line":

            ctx.beginPath();

            ctx.moveTo(
                startX,
                startY
            );

            ctx.lineTo(
                e.offsetX,
                e.offsetY
            );

            ctx.stroke();

            break;

        case "rectangle":

            ctx.strokeRect(
                startX,
                startY,
                width,
                height
            );

            break;

        case "circle":

            const radius =
                Math.sqrt(
                    width * width +
                    height * height
                );

            ctx.beginPath();

            ctx.arc(
                startX,
                startY,
                radius,
                0,
                Math.PI * 2
            );

            ctx.stroke();

            break;

        case "triangle":

            ctx.beginPath();

            ctx.moveTo(
                startX,
                startY
            );

            ctx.lineTo(
                startX + width,
                startY + height
            );

            ctx.lineTo(
                startX - width,
                startY + height
            );

            ctx.closePath();

            ctx.stroke();

            break;
            case "arrow":

    ctx.beginPath();

    ctx.moveTo(startX, startY);

    ctx.lineTo(e.offsetX, e.offsetY);

    ctx.stroke();

    const angle = Math.atan2(
        e.offsetY - startY,
        e.offsetX - startX
    );

    const headLength = 15;

    ctx.beginPath();

    ctx.moveTo(e.offsetX, e.offsetY);

    ctx.lineTo(
        e.offsetX -
        headLength * Math.cos(angle - Math.PI / 6),

        e.offsetY -
        headLength * Math.sin(angle - Math.PI / 6)
    );

    ctx.moveTo(e.offsetX, e.offsetY);

    ctx.lineTo(
        e.offsetX -
        headLength * Math.cos(angle + Math.PI / 6),

        e.offsetY -
        headLength * Math.sin(angle + Math.PI / 6)
    );

    ctx.stroke();

    break;
    case "diamond":

    ctx.beginPath();

    ctx.moveTo(
        startX,
        startY - height / 2
    );

    ctx.lineTo(
        startX + width / 2,
        startY
    );

    ctx.lineTo(
        startX,
        startY + height / 2
    );

    ctx.lineTo(
        startX - width / 2,
        startY
    );

    ctx.closePath();

    ctx.stroke();

    break;
case "star":

    const outerRadius =
        Math.max(
            Math.abs(width),
            Math.abs(height)
        ) / 2;

    const innerRadius =
        outerRadius / 2;

    ctx.beginPath();

    for (let i = 0; i < 10; i++) {

        const radius =
            i % 2 === 0
                ? outerRadius
                : innerRadius;

        const angle =
            (Math.PI / 5) * i -
            Math.PI / 2;

        const x =
            startX +
            radius *
            Math.cos(angle);

        const y =
            startY +
            radius *
            Math.sin(angle);

        if (i === 0) {

            ctx.moveTo(x, y);

        } else {

            ctx.lineTo(x, y);

        }

    }

    ctx.closePath();

    ctx.stroke();

    break;
    case "heart":

    ctx.beginPath();

    const heartSize =
        Math.max(
            Math.abs(width),
            Math.abs(height)
        );

    ctx.moveTo(
        startX,
        startY + heartSize / 4
    );

    ctx.bezierCurveTo(
        startX,
        startY,
        startX - heartSize / 2,
        startY,
        startX - heartSize / 2,
        startY + heartSize / 4
    );

    ctx.bezierCurveTo(
        startX - heartSize / 2,
        startY + heartSize / 2,
        startX,
        startY + heartSize,
        startX,
        startY + heartSize
    );

    ctx.bezierCurveTo(
        startX,
        startY + heartSize,
        startX + heartSize / 2,
        startY + heartSize / 2,
        startX + heartSize / 2,
        startY + heartSize / 4
    );

    ctx.bezierCurveTo(
        startX + heartSize / 2,
        startY,
        startX,
        startY,
        startX,
        startY + heartSize / 4
    );

    ctx.stroke();

    break;
    }

}

function stopDrawing() {

    if (!drawing) return;

    drawing = false;

    saveState();

}

/* HISTORY */

function saveState() {

    historyStep++;

    if (
        historyStep <
        history.length
    ) {

        history.length =
            historyStep;

    }

    history.push(
        canvas.toDataURL()
    );

}

function restoreState(step) {

    const img =
        new Image();

    img.src =
        history[step];

    img.onload = () => {

        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

        ctx.drawImage(
            img,
            0,
            0
        );

    };

}

saveState();

/* UNDO */

document
.getElementById("undo")
.addEventListener(
    "click",
    () => {

        if (
            historyStep <= 0
        ) return;

        historyStep--;

        restoreState(
            historyStep
        );

    }
);

/* REDO */

document
.getElementById("redo")
.addEventListener(
    "click",
    () => {

        if (
            historyStep >=
            history.length - 1
        ) return;

        historyStep++;

        restoreState(
            historyStep
        );

    }
);

/* CLEAR */

document
.getElementById("clear")
.addEventListener(
    "click",
    () => {

        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

        saveState();

    }
);

/* DOWNLOAD */

document
.getElementById("download")
.addEventListener(
    "click",
    () => {

        const link =
            document.createElement(
                "a"
            );

        link.download =
            "sketch-pro.png";

        link.href =
            canvas.toDataURL(
                "image/png"
            );

        link.click();

    }
);

/* BRUSH VALUE */

brushSize.addEventListener(
    "input",
    () => {

        brushValue.textContent =
            brushSize.value +
            " px";

    }
);

/* COLOR PALETTE */

const palettes =
document.querySelectorAll(
    ".palette"
);

palettes.forEach(color => {

    color.addEventListener(
        "click",
        () => {

            const selectedColor =
                window
                .getComputedStyle(
                    color
                )
                .backgroundColor;

            colorPicker.value =
                rgbToHex(
                    selectedColor
                );

        }
    );

});

function rgbToHex(rgb) {

    const result =
        rgb.match(/\d+/g);

    if (!result) return "#000000";

    return (
        "#" +
        result
        .slice(0, 3)
        .map(x =>
            parseInt(x)
            .toString(16)
            .padStart(2, "0")
        )
        .join("")
    );

}

/* IMAGE UPLOAD */

document
.getElementById("upload")
.addEventListener(
    "change",
    e => {

        const file =
            e.target.files[0];

        if (!file) return;

        const reader =
            new FileReader();

        reader.onload =
        function(event) {

            const img =
                new Image();

            img.onload =
            function() {

                ctx.drawImage(
                    img,
                    0,
                    0,
                    canvas.width,
                    canvas.height
                );

                saveState();

            };

            img.src =
                event.target.result;

        };

        reader.readAsDataURL(
            file
        );

    }
);

/* DARK MODE */

document
.getElementById(
    "darkMode"
)
.addEventListener(
    "click",
    () => {

        document.body
        .classList.toggle(
            "dark-mode"
        );

    }
);

/* SHARE BUTTON */

const shareBtn =
document.querySelector(
    ".share-btn"
);

if (shareBtn) {

    shareBtn.addEventListener(
        "click",
        () => {

            alert(
                "Share feature coming soon!"
            );

        }
    );

}

/* LAYER BUTTON */

const addLayer =
document.getElementById(
    "addLayer"
);

if (addLayer) {

    let count = 1;

    addLayer.addEventListener(
        "click",
        () => {

            count++;

            const layer =
            document.createElement(
                "div"
            );

            layer.className =
                "layer-item";

            layer.innerHTML =
                "👁 Layer " +
                count;

            addLayer
            .parentElement
            .parentElement
            .appendChild(
                layer
            );

        }
    );

}
/* BACKGROUND COLOR PICKER */

const bgColors =
document.querySelectorAll(".bg-color");

bgColors.forEach(color => {

    color.addEventListener(
        "click",
        () => {

            canvas.style.background =
                color.dataset.color;

        }
    );

});

const bgColorPicker =
document.getElementById(
    "bgColorPicker"
);

bgColorPicker.addEventListener(
    "input",
    () => {

        canvas.style.background =
            bgColorPicker.value;

    }
);