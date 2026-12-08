let score = 0;

const scoreText = document.getElementById("score");
const clickBtn = document.getElementById("clickBtn");

clickBtn.addEventListener("click", function() {
    score = score + 1;
    scoreText.textContent = score;
});