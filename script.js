let max = prompt("Enter the maximum number");

let randomNum = Math.floor(Math.random() * max) + 1;

let guess = prompt("Guess the number");

while (true) {

    if (guess == "quit") {
        alert("Game Quit!");
        console.log("Game Quit!");
        break;
    }

    if (Number(guess) === randomNum) {
        alert("Congratulations! You guessed the correct number.");
        console.log("Congratulations! You guessed the correct number.");
        break;
    }

    else if (Number(guess) < randomNum) {
        guess = prompt("Too low! Try again");
    }

    else {
        guess = prompt("Too high! Try again");
    }
}