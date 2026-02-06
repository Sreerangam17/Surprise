// script.js

// Wait until the page and animations are done
window.addEventListener('load', () => {
    // Delay the confetti start until the cake/candle animations are finished
    setTimeout(() => {
        startConfetti();
    }, 5000); // Adjust delay if animations are longer
});

function startConfetti() {
    const container = document.createElement('div');
    container.id = 'confetti-container';
    container.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        pointer-events: none;
        overflow: hidden;
        z-index: 9999;
    `;
    document.body.appendChild(container);

    const colors = ['#f2d74e', '#95c3de', '#ff9a91', '#a4ffc4', '#ffffff'];

    // Create hundreds of confetti dots
    for (let i = 0; i < 200; i++) {
        const dot = document.createElement('div');
        const size = Math.random() * 8 + 4;
        const delay = Math.random() * 5; // stagger start
        dot.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            top: -20px;
            left: ${Math.random() * 100}vw;
            border-radius: 50%;
            opacity: ${Math.random()};
            transform: translateY(0) rotate(${Math.random() * 360}deg);
            animation: confettiFall ${Math.random() * 3 + 3}s linear ${delay}s infinite;
        `;
        container.appendChild(dot);
    }

    // Add CSS for the fall animation dynamically
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes confettiFall {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translateY(110vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}
function startSurprise(){

    // 📳 Shake screen
    document.body.classList.add("shake");

    // ❤️ Create floating hearts
    const hearts = document.getElementById("hearts");

    for(let i=0;i<30;i++){
        const heart = document.createElement("div");
        heart.className="heart";
        heart.innerHTML="❤️";
        heart.style.left=Math.random()*100+"vw";
        heart.style.top="80vh";
        heart.style.fontSize=(Math.random()*20+20)+"px";
        heart.style.animationDuration=(Math.random()*1+1.5)+"s";
        hearts.appendChild(heart);

        setTimeout(()=>heart.remove(),2000);
    }

    // ⏱ After effect → show cake
    setTimeout(()=>{
        document.getElementById("startScreen").style.display="none";
        document.getElementById("cake").style.display="block";
        document.querySelector(".candle").style.display="block";
        document.querySelector(".text").style.display="block";
    },800);
}

