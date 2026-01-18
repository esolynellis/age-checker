const myInput = document.getElementById("myInput");
const myButton = document.getElementById("myButton");
const resultStatement = document.getElementById("resultStatement");
let age;

myButton.onclick = function () {
  if (age === "") {
    resultStatement.textContent = "Input хоосон байна!";
    return;
  }
  age = myInput.value;
  age = Number(age);
  if (age >= 100) {
    resultStatement.textContent = "You are TOO OLD to enter this site!";
  } else if (age >= 18) {
    resultStatement.textContent = "You can enter this site!";
  } else if (age == 0) {
    resultStatement.textContent =
      "You were just born, So can't enter this site!";
  } else if (age < 0) {
    resultStatement.textContent = "Your age can't below 0!";
  } else {
    resultStatement.textContent = "You can't enter this site!";
  }
};
