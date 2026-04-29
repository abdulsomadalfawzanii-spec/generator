function randomgenerator(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
function executor() {
  let myRandom1 = randomgenerator(1, 100);
  let myRandom2 = randomgenerator(1, 100);
  let max = Math.max(myRandom1, myRandom2);
  let min = Math.min(myRandom1, myRandom2);

  document.getElementById("result").innerHTML =`The first generated number is ${myRandom1} and the second is ${myRandom2}.The minimum between the two of them is ${min}.The final computation based on the assignment is ${myRandom1 * (myRandom1 + myRandom2)}`;
}
