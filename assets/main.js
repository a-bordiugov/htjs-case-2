(function () {
  // DOM элементы
  const counterValueEl = document.getElementById("counterDisplay");
  const incrementBtn = document.getElementById("incrementBtn");
  const decrementBtn = document.getElementById("decrementBtn");
  const extremeMsgDiv = document.getElementById("extremeMessage");

  // Состояние счетчика
  let currentValue = 0;

  // Обновление UI
  function updateUI() {
    if (counterValueEl instanceof HTMLElement) {
      counterValueEl.textContent = currentValue.toString();

      if (currentValue > 0) {
        counterValueEl.style.backgroundColor = "#ffdd88";
        counterValueEl.style.color = "#3b2c1f";
        counterValueEl.style.borderColor = "#ffcd7e";
      } else if (currentValue < 0) {
        counterValueEl.style.backgroundColor = "#b5e3b5";
        counterValueEl.style.color = "#2c4a2c";
        counterValueEl.style.borderColor = "#a0d4a0";
      } else {
        counterValueEl.style.backgroundColor = "#fba9a2";
        counterValueEl.style.color = "#631d14";
        counterValueEl.style.borderColor = "#ff9085";
      }
    }

    if (incrementBtn instanceof HTMLButtonElement) {
      incrementBtn.disabled = currentValue >= 10;
    }

    if (decrementBtn instanceof HTMLButtonElement) {
      decrementBtn.disabled = currentValue <= -10;
    }

    if (extremeMsgDiv instanceof HTMLElement) {
      extremeMsgDiv.style.opacity = Math.abs(currentValue) === 10 ? "1" : "0";
    }
  }

  function increment() {
    if (currentValue >= 10) return;
    currentValue = currentValue + 1;
    updateUI();
  }

  function decrement() {
    if (currentValue <= -10) return;
    currentValue = currentValue - 1;
    updateUI();
  }

  incrementBtn instanceof HTMLButtonElement &&
    incrementBtn.addEventListener("click", increment);
  decrementBtn instanceof HTMLButtonElement &&
    decrementBtn.addEventListener("click", decrement);

  // Инициализация UI
  updateUI();
})();
