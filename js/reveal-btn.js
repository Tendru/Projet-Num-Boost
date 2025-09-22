let isAnimating = false; // Prevents multiple animations

function showText(index) {
    if (isAnimating) return; // Ignore clicks during animation

    let currentVisible = document.querySelector('.visible');

    if (currentVisible && currentVisible.id !== `text${index}`) {
        isAnimating = true; // Lock interactions

        // Fade out the current text
        currentVisible.classList.remove('visible');
        currentVisible.classList.add('fade-out');

        setTimeout(() => {
            currentVisible.classList.add('hidden');
            currentVisible.classList.remove('fade-out');

            // Fade in the new text
            let newText = document.getElementById(`text${index}`);
            newText.classList.remove('hidden');
            newText.classList.add('fade-in');

            setTimeout(() => {
                newText.classList.remove('fade-in');
                newText.classList.add('visible');
                isAnimating = false; // Unlock interactions
            }, 1000);
        }, 1000);
    } else if (!currentVisible) {
        // If no text is visible, show the new one directly
        isAnimating = true;
        let newText = document.getElementById(`text${index}`);
        newText.classList.remove('hidden');
        newText.classList.add('fade-in');

        setTimeout(() => {
            newText.classList.remove('fade-in');
            newText.classList.add('visible');
            isAnimating = false;
        }, 1000);
    }
}

document.addEventListener("DOMContentLoaded", function () {
    let hoverAudio = new Audio(`snd/button_hover.wav`);
    let clickAudio = new Audio(`snd/button_click.wav`);

    // Select all elements with the class `.sndTrig`
    document.querySelectorAll(".sndTrig").forEach(button => {
        button.addEventListener("mouseover", function () {
            let hoverAudio = new Audio(`snd/button_hover.wav`);
            hoverAudio.currentTime = 0;
            hoverAudio.play();
        });
    });

    // Select all elements with the class `.sndClick`
    document.querySelectorAll(".sndClick").forEach(button => {
        button.addEventListener("click", function () {
            clickAudio.currentTime = 0; // Reset playback
            clickAudio.play();
        });
    });
});

document.addEventListener("DOMContentLoaded", function () {
    let slideHoverSnd = new Audio(`snd/button_slide_in.wav`);

    document.querySelectorAll(".sndSlide").forEach(button => {
        button.addEventListener("mouseover", function () {
            let slideHoverSnd = new Audio(`snd/button_slide_in.wav`);
            slideHoverSnd.play();
        });
    });
});
