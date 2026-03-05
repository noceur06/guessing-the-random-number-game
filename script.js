// random number guess game

function randomNumber(num) {
  if (num > 100) {
    throw new Error("given number should be less then 100");
  }

  let start = 1;
  let end = 100;

  let high = num + 10;
  let low = num - 10;

  let random = Math.floor(Math.random() * (end - start + 1) + start);

  console.log("random number:", random);

  if (random === num) {
    console.log("you guessed the correct number");
  } else if (random > num && random <= high) {
    console.log("you are a bit low");
  } else if (random < num && random >= low) {
    console.log("you are a bit high");
  } else if (random > high) {
    console.log("you are too low");
  } else {
    console.log("you are too high");
  }
}

let input = prompt("guess the random number");

let thenum = Number(input);

randomNumber(thenum);
