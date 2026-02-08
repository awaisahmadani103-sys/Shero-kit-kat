const sky = document.getElementById("sky");

const playerKite = document.getElementById("playerKite");
const playerString = document.getElementById("playerString");

const kite1 = document.getElementById("kite1");
const string1 = document.getElementById("string1");

const kite2 = document.getElementById("kite2");
const string2 = document.getElementById("string2");

// Initial positions
kite1.style.left = "200px";
kite1.style.top = "150px";

kite2.style.left = "700px";
kite2.style.top = "200px";

function drawString(string, kiteX, kiteY, baseX, baseY) {
    const dx = kiteX - baseX;
    const dy = baseY - kiteY;
    const length = Math.sqrt(dx * dx + dy * dy);
    const angle = Math.atan2(dx, dy) * (180 / Math.PI);

    string.style.height = length + "px";
    string.style.left = baseX + "px";
    string.style.bottom = "0px";
    string.style.transform = `rotate(${angle}deg)`;
}

function movePlayer(x, y) {
    playerKite.style.left = (x - 22) + "px";
    playerKite.style.top = (y - 22) + "px";

    const rect = sky.getBoundingClientRect();
    drawString(playerString, x, y, rect.width / 2, rect.height);
}

// Mouse
sky.addEventListener("mousemove", e => {
    movePlayer(e.clientX, e.clientY);
});

// Touch
sky.addEventListener("touchmove", e => {
    const t = e.touches[0];
    movePlayer(t.clientX, t.clientY);
});

// Enemy strings update
setInterval(() => {
    const rect = sky.getBoundingClientRect();

    drawString(
        string1,
        kite1.offsetLeft + 22,
        kite1.offsetTop + 22,
        200,
        rect.height
    );

    drawString(
        string2,
        kite2.offsetLeft + 22,
        kite2.offsetTop + 22,
        700,
        rect.height
    );
}, 50);
