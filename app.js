let maxnumber = 100;
let minnumber = 1;

let secretnumber = Math.floor(Math.random() * maxnumber) + 1;
// let secretnumber = parseInt(Math.random() * 10) + 1;

let tentativas = 1;
let guess;

while (guess != secretnumber) {
  guess = Number(
    prompt(`Guess a number between ${minnumber} and ${maxnumber}`)
  );
  if (guess == secretnumber) {
    break;
  } else {
    if (guess > secretnumber) {
      alert(`Too high then ${guess}! Try again.`);
    } else {
      alert(`Too low then ${guess}! Try again.`);
    }
    tentativas++;
  }
}

let wordtry = tentativas > 1 ? "tries" : "try";

alert(
  `You got it right! You guessed the secret number: ${secretnumber} with ${tentativas} ${wordtry}!`
);
