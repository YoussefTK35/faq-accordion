const questions = document.querySelectorAll(".question");

const answers = document.querySelectorAll(".answer");

const icons = document.querySelectorAll(".question-icon img");

function toggle(event) {
  if (event.target.parentElement.nextElementSibling.style.display === "block") {
    event.target.nextElementSibling.src = "/assets/images/icon-plus.svg";
    event.target.parentElement.nextElementSibling.style.display = "none";
  } else {
    answers.forEach((answer) => {
      answer.style.display = "none";
    });
    icons.forEach((icon) => {
      icon.src = "/assets/images/icon-plus.svg";
    });
    event.target.nextElementSibling.src = "/assets/images/icon-minus.svg";
    event.target.parentElement.nextElementSibling.style.display = "block";
  }
}

questions.forEach((question) => {
  question.addEventListener("click", (event) => {
    toggle(event);
  });
  question.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      toggle(event);
    }
  });
});
