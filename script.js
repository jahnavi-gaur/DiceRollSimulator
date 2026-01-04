const dice = document.querySelector('.dice')
const btn = document.querySelector('#roll-button')

const rollHistory = document.querySelector('#roll-history')
const diceFaces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

btn.addEventListener('click', () => {
    dice.classList.add("rolling");
     
    setTimeout(() => {
        dice.classList.remove("rolling");

        dice.innerText = diceFaces[Math.floor(Math.random() * 6)];
        addToHistory(dice.innerText)
    }, 500);

})

let count = 1
function addToHistory(diceText) {
  const li = document.createElement("li");
  li.innerHTML = `Roll ${count}: <span>${diceText}</span>`
  count = count + 1
  rollHistory.appendChild(li)
}