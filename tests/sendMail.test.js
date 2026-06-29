/**
 * @jest-environment jsdom
 */
const fs = require("fs");
const path = require("path");

function loadSendMail() {
  const jQueryMock = function (selector) {
    const el = {
      on: jest.fn(),
      find: jest.fn().mockReturnThis(),
      removeClass: jest.fn().mockReturnThis(),
      addClass: jest.fn().mockReturnThis(),
      slideDown: jest.fn().mockReturnThis(),
      clearForm: jest.fn().mockReturnThis(),
      val: jest.fn().mockReturnValue(""),
    };
    return el;
  };
  global.$ = jQueryMock;
  global.jQuery = jQueryMock;

  document.body.innerHTML = `
    <form id="preregister-form">
      <div class="message"></div>
      <div class="errorMessage"></div>
      <input id="preregister_name" value="" />
      <input id="preregister_email" value="" />
      <input id="preregister_age" value="" />
      <input id="preregister_website" value="" />
      <button id="submit-preregister">Submit</button>
    </form>
  `;

  const code = fs.readFileSync(
    path.resolve(__dirname, "../assets/js/sendMail.js"),
    "utf-8"
  );
  (0, eval)(code);
}

beforeEach(() => {
  jest.restoreAllMocks();
  loadSendMail();
});

describe("ValidateEmail", () => {
  test("returns false for empty string", () => {
    expect(global.ValidateEmail("")).toBe(false);
  });

  test("returns true for valid email addresses", () => {
    expect(global.ValidateEmail("user@example.com")).toBe(true);
    expect(global.ValidateEmail("test.user@domain.org")).toBe(true);
    expect(global.ValidateEmail("name@sub.domain.co")).toBe(true);
    expect(global.ValidateEmail("user123@example.net")).toBe(true);
  });

  test("returns false and alerts for invalid email addresses", () => {
    global.alert = jest.fn();

    expect(global.ValidateEmail("invalid")).toBe(false);
    expect(global.alert).toHaveBeenCalledWith("Enter valid email address");

    global.alert.mockClear();
    expect(global.ValidateEmail("@nodomain.com")).toBe(false);
    expect(global.alert).toHaveBeenCalled();

    global.alert.mockClear();
    expect(global.ValidateEmail("user@")).toBe(false);
    expect(global.alert).toHaveBeenCalled();

    global.alert.mockClear();
    expect(global.ValidateEmail("user@.com")).toBe(false);
    expect(global.alert).toHaveBeenCalled();
  });

  test("returns true for emails with dots in local part", () => {
    expect(global.ValidateEmail("first.last@example.com")).toBe(true);
  });

  test("returns true for emails with hyphens", () => {
    expect(global.ValidateEmail("user-name@example.com")).toBe(true);
  });

  test("returns false for emails with spaces", () => {
    global.alert = jest.fn();
    expect(global.ValidateEmail("user @example.com")).toBe(false);
  });

  test("returns false for emails without TLD", () => {
    global.alert = jest.fn();
    expect(global.ValidateEmail("user@domain")).toBe(false);
  });
});
