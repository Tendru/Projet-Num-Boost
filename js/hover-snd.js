const sndTrig = document.querySelector(".sndTrig");

const srcPrefix = "V:\Documents\Visual Studio Code\Project Num and boost\snd";
const audio = new Audio(`${srcPrefix}/button_hover.wav`);

sndTrig.addEventListener("mouseover", function (e) {
    audio.play();
});

sndTrig.addEventListener("mouseleave", function (e) {
    audio.pause();
    audio.currentTime = 0;
});