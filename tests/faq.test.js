/**
 * @jest-environment jsdom
 */
const fs = require("fs");
const path = require("path");

function setupDOM() {
  document.body.innerHTML = '<div id="container"></div>';
}

function loadScript() {
  setupDOM();

  const jQueryMock = function (selector) {
    if (typeof selector === "function") {
      // $(document).ready(fn) pattern - don't auto-execute
      return { ready: jest.fn() };
    }
    return {
      on: jest.fn(),
      bind: jest.fn(),
      ready: jest.fn(),
      hasClass: jest.fn().mockReturnValue(false),
      parent: jest.fn().mockReturnThis(),
      next: jest.fn().mockReturnThis(),
      slideUp: jest.fn().mockReturnThis(),
      slideDown: jest.fn().mockReturnThis(),
      addClass: jest.fn().mockReturnThis(),
      removeClass: jest.fn().mockReturnThis(),
    };
  };
  jQueryMock.fn = {};
  global.$ = jQueryMock;
  global.jQuery = jQueryMock;

  const code = fs.readFileSync(
    path.resolve(__dirname, "../assets/js/faq.js"),
    "utf-8"
  );
  (0, eval)(code);
}

beforeEach(() => {
  loadScript();
});

describe("showQuestions", () => {
  test("creates a FAQ element with question and answer", () => {
    const container = document.getElementById("container");
    const data = {
      question: "What is LedgerMail?",
      answer: "A blockchain email solution.",
    };

    global.showQuestions(data);

    expect(container.children.length).toBe(1);
    const item = container.children[0];
    expect(item.classList.contains("faq-singular")).toBe(true);
    expect(item.querySelector(".faq-question").textContent.trim()).toBe(
      "What is LedgerMail?"
    );
    expect(item.querySelector(".faq-answer div").textContent.trim()).toBe(
      "A blockchain email solution."
    );
  });

  test("appends multiple FAQ items", () => {
    const container = document.getElementById("container");

    global.showQuestions({
      question: "Q1",
      answer: "A1",
    });
    global.showQuestions({
      question: "Q2",
      answer: "A2",
    });
    global.showQuestions({
      question: "Q3",
      answer: "A3",
    });

    expect(container.children.length).toBe(3);
  });

  test("renders HTML in answer", () => {
    const container = document.getElementById("container");
    global.showQuestions({
      question: "Test",
      answer: "Answer with <br> line break",
    });

    const answerDiv = container.querySelector(".faq-answer div");
    expect(answerDiv.innerHTML.trim()).toBe("Answer with <br> line break");
  });

  test("adds faq-singular class to each item", () => {
    const container = document.getElementById("container");
    global.showQuestions({ question: "Q", answer: "A" });

    const item = container.children[0];
    expect(item.className).toBe("faq-singular");
  });

  test("creates h2 element for question", () => {
    const container = document.getElementById("container");
    global.showQuestions({ question: "Test Question", answer: "Test Answer" });

    const h2 = container.querySelector("h2.faq-question");
    expect(h2).not.toBeNull();
    expect(h2.tagName).toBe("H2");
  });
});
