let clickCount = 0;

function goFinal() {
    document.getElementById("mainBox").innerHTML = `
        <h1>💖 OF COURSE YOU'RE NOT 💖</h1>
        <p style="font-size:20px;">How can you be mad at me, princess? 💕</p>
    `;
}

function yesClicked() {
    clickCount++;

    let yesBtn = document.getElementById("yesBtn");

    if (clickCount <= 4) {
        yesBtn.style.transform = "scale(" + (1 - clickCount * 0.2) + ")";
    }

    else if (clickCount === 5) {
        yesBtn.style.position = "absolute";
        yesBtn.style.right = "20px";
        yesBtn.style.top = "20px";
    }

    else if (clickCount >= 6) {
        yesBtn.onmouseover = function() {
            let x = Math.random() * window.innerWidth;
            let y = Math.random() * window.innerHeight;

            yesBtn.style.position = "absolute";
            yesBtn.style.left = x + "px";
            yesBtn.style.top = y + "px";
        };
    }
}