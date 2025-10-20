// Welcome the player
let playerName = prompt("Welcome to Bear Ninja Hunter! Please enter your name to get started:");

// Greet the player
alert("Hi " + playerName + "! Let's play!");

// Prompt player for their choice
let userChoice = prompt("Who are you, Bear, Ninja, or Hunter?").toLowerCase();

// Computer choice (still hardcoded)
let computerChoice = "bear";

// Game logic
let result = "";

if (userChoice === computerChoice) {
  result = "It's a tie!";
} else if (userChoice === "bear" && computerChoice === "ninja") {
  result = "You win! Bear beats Ninja!";
} else if (userChoice === "ninja" && computerChoice === "hunter") {
  result = "You win! Ninja beats Hunter!";
} else if (userChoice === "hunter" && computerChoice === "bear") {
  result = "You win! Hunter beats Bear!";
} else {
  result = "Computer wins!";
}

// Output results to both page and console
document.write(playerName + ", you chose " + userChoice + "!<br>");
document.write("The computer chose " + computerChoice + "!<br>");
document.write(result);

console.log(playerName + ", you chose " + userChoice + "!");
console.log("The computer chose " + computerChoice + "!");
console.log(result);