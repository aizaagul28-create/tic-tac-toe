document.addEventListener("DOMContentLoaded", () => {
  const boxes = document.querySelectorAll(".box");
  const resetBtn = document.querySelector(".reset");
  const turnContainer = document.querySelector(".turn-Details");
  const winModal = document.querySelector(".modal");
  const winMessageContent = document.querySelector(".winMessageContent");
  const playAgain = document.querySelector(".play-again");

  const ting = new Audio("ting.mp3");
  const winAudio = new Audio("gameover.mp3");

  let turn = "X";
  let isGameOver = false;

  const WIN_COMBOS = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  const changeTurn = () => {
    // Use letter O (not number zero)
    turn = turn === "X" ? "O" : "X";
  };

  const checkWin = () => {
    for (let combo of WIN_COMBOS) {
      const [a, b, c] = combo;
      if (
        boxes[a].textContent !== "" &&
        boxes[a].textContent === boxes[b].textContent &&
        boxes[a].textContent === boxes[c].textContent
      ) {
        const winner = boxes[a].textContent;
        // use template literals with backticks
        if (turnContainer) turnContainer.textContent = `${winner} won 🎉`;
        isGameOver = true;
        // try to play sound (may be blocked by browser until user interaction)
        try { winAudio.play(); } catch (e) { /* ignore autoplay block */ }

        if (winMessageContent) winMessageContent.textContent = `Player ${winner} Wins! 🎉`;
        if (winModal) winModal.style.display = "flex";

        // highlight winning boxes (optional)
        combo.forEach((i) => boxes[i].classList.add("winner"));
        return;
      }
    }
  };

  const checkForDraw = () => {
    if (isGameOver) return;
    const allFilled = Array.from(boxes).every((box) => box.textContent !== "");
    if (allFilled) {
      if (winMessageContent) winMessageContent.textContent = "It's a Draw! 🤝";
      if (winModal) winModal.style.display = "flex";
      try { winAudio.play(); } catch (e) {}
      isGameOver = true;
    }
  };

  const resetFunction = () => {
    boxes.forEach((box) => {
      box.textContent = "";
      box.classList.remove("winner");
    });
    turn = "X";
    isGameOver = false;
    if (turnContainer) turnContainer.textContent = "Turn for X";
    if (winModal) winModal.style.display = "none";
  };

  // --- Event listeners ---
  boxes.forEach((box) => {
    box.addEventListener("click", (e) => {
      // use currentTarget to avoid inner element clicks
      const target = e.currentTarget;
      if (target.textContent === "" && !isGameOver) {
        target.textContent = turn;
        try { ting.play(); } catch (e) {}
        checkWin();
        checkForDraw();
        if (!isGameOver) {
          changeTurn();
          if (turnContainer) turnContainer.textContent = `Turn for ${turn}`;
        }
      }
    });
  });

  if (resetBtn) resetBtn.addEventListener("click", resetFunction);
  if (playAgain) playAgain.addEventListener("click", resetFunction);
});
