$(document).ready(async function () {
  await fetch("./assets/js/faqData.json")
    .then((response) => response.json())
    .then((data) => {
      Object.keys(data).map((key) => {
        showQuestions(data[key]);
      });
    });
  // await $(".faqs-container .faq-singular:first-child")
  //   .addClass("active")
  //   .children(".faq-answer")
  //   .slideDown(); //Remove this line if you dont want the first item to be opened automatically.
  await $(".faq-question").bind("click", function () {

    if ($(this).parent().hasClass("active")) {
      $(this).next().slideUp();
      $(this).parent().removeClass("active");
    } else {
      $(".faq-answer").slideUp();
      $(".faq-singular").removeClass("active");
      $(this).parent().addClass("active");
      $(this).next().slideDown();
    }
  });
});

function showQuestions(data) {
  let container = document.getElementById("container");
  let item = document.createElement("div");

  let questionEl = document.createElement("h2");
  questionEl.className = "faq-question";
  questionEl.textContent = data.question;

  let answerWrapper = document.createElement("div");
  answerWrapper.className = "faq-answer";
  let answerInner = document.createElement("div");
  answerInner.textContent = data.answer;
  answerWrapper.appendChild(answerInner);

  item.appendChild(questionEl);
  item.appendChild(answerWrapper);
  item.classList.add("faq-singular");
  container.appendChild(item);
}

