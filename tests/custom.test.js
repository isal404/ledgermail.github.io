/**
 * @jest-environment jsdom
 */
const fs = require("fs");
const path = require("path");

let fadeOutCallback;

function setupDOM() {
  document.body.innerHTML =
    '<img id="cus-com-img" src="images/original.png" />';
}

function loadScript() {
  setupDOM();

  fadeOutCallback = null;
  const jQueryMock = function (selector) {
    const el = document.querySelector(selector);
    const chainable = {
      fadeOut: jest.fn(function (duration, cb) {
        fadeOutCallback = cb;
        return chainable;
      }),
      fadeIn: jest.fn().mockReturnThis(),
      attr: jest.fn(function (key, value) {
        if (el && value !== undefined) {
          el.setAttribute(key, value);
        }
        return chainable;
      }),
    };
    return chainable;
  };
  global.$ = jQueryMock;
  global.jQuery = jQueryMock;

  const code = fs.readFileSync(
    path.resolve(__dirname, "../assets/js/custom.js"),
    "utf-8"
  );
  (0, eval)(code);
}

beforeEach(() => {
  loadScript();
});

describe("showCustomization", () => {
  test("calls fadeOut on the image element", () => {
    global.showCustomization();
    expect(fadeOutCallback).toBeDefined();
  });

  test("sets image src to customization.png in fadeOut callback", () => {
    global.showCustomization();
    fadeOutCallback();
    const img = document.getElementById("cus-com-img");
    expect(img.getAttribute("src")).toBe("images/customization.png");
  });
});

describe("showCommercialization", () => {
  test("calls fadeOut on the image element", () => {
    global.showCommercialization();
    expect(fadeOutCallback).toBeDefined();
  });

  test("sets image src to commercialization.png in fadeOut callback", () => {
    global.showCommercialization();
    fadeOutCallback();
    const img = document.getElementById("cus-com-img");
    expect(img.getAttribute("src")).toBe("images/commercialization.png");
  });
});
