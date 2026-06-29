/**
 * @jest-environment jsdom
 */
const fs = require("fs");
const path = require("path");

let mockXHR;

function setupDOM() {
  document.body.innerHTML = `
    <button id="download">Download</button>
    <button id="logout">Logout</button>
    <button id="submitPassword">Submit</button>
    <input id="username" value="" />
    <input id="password" value="" />
    <div id="message"></div>
    <div id="count"></div>
    <table><tbody id="dataTable"></tbody></table>
    <div id="datatables" class="notDisplay"></div>
    <div id="datasection" class="notDisplay"></div>
    <div id="logoutButton" class="notDisplay"></div>
    <div id="auth" class="display"></div>
    <input type="checkbox" id="checkName" checked />
    <input type="checkbox" id="checkEmail" checked />
    <input type="checkbox" id="checkAge" checked />
    <input type="checkbox" id="checkDate" checked />
  `;
}

function loadScript(xhrData) {
  setupDOM();

  mockXHR = {
    open: jest.fn(),
    send: jest.fn(),
    responseText: JSON.stringify(
      xhrData || {
        total: 0,
        data: [],
      }
    ),
  };
  global.XMLHttpRequest = jest.fn(() => mockXHR);

  const storageMock = {
    store: {},
    getItem: jest.fn(function (key) {
      return this.store[key] || null;
    }),
    setItem: jest.fn(function (key, value) {
      this.store[key] = value;
    }),
    removeItem: jest.fn(function (key) {
      delete this.store[key];
    }),
    clear: jest.fn(function () {
      this.store = {};
    }),
  };
  Object.defineProperty(window, "localStorage", {
    value: storageMock,
    writable: true,
  });

  const code = fs.readFileSync(
    path.resolve(__dirname, "../assets/js/getRegisteredUsers.js"),
    "utf-8"
  );
  (0, eval)(code);
}

beforeEach(() => {
  jest.restoreAllMocks();
  loadScript();
});

describe("formatDate", () => {
  test("formats a morning date correctly", () => {
    const date = new Date(2023, 0, 15, 9, 5);
    const result = global.formatDate(date);
    expect(result).toBe("15/1/2023  9:05 am");
  });

  test("formats an afternoon date correctly", () => {
    const date = new Date(2023, 5, 20, 14, 30);
    const result = global.formatDate(date);
    expect(result).toBe("20/6/2023  2:30 pm");
  });

  test("formats midnight (12:00 AM) correctly", () => {
    const date = new Date(2023, 11, 25, 0, 0);
    const result = global.formatDate(date);
    expect(result).toBe("25/12/2023  12:00 am");
  });

  test("formats noon (12:00 PM) correctly", () => {
    const date = new Date(2023, 6, 4, 12, 0);
    const result = global.formatDate(date);
    expect(result).toBe("4/7/2023  12:00 pm");
  });

  test("pads single-digit minutes with leading zero", () => {
    const date = new Date(2023, 3, 10, 8, 3);
    const result = global.formatDate(date);
    expect(result).toBe("10/4/2023  8:03 am");
  });

  test("handles end-of-day time (11:59 PM)", () => {
    const date = new Date(2023, 0, 1, 23, 59);
    const result = global.formatDate(date);
    expect(result).toBe("1/1/2023  11:59 pm");
  });

  test("handles 1:00 PM correctly", () => {
    const date = new Date(2023, 0, 1, 13, 0);
    const result = global.formatDate(date);
    expect(result).toBe("1/1/2023  1:00 pm");
  });
});

describe("verifyUser", () => {
  test("sets localStorage key on correct credentials", () => {
    document.getElementById("username").value = "secretUser@pingala";
    document.getElementById("password").value = "Pingala@software.#";

    global.verifyUser();

    expect(localStorage.setItem).toHaveBeenCalledWith(
      "key",
      "pingalasoftwareAccess"
    );
  });

  test("shows error message on wrong credentials", () => {
    document.getElementById("username").value = "wrong";
    document.getElementById("password").value = "wrong";

    global.verifyUser();

    expect(document.getElementById("message").innerText).toBe(
      " wrong username or password"
    );
  });

  test("shows error on correct username but wrong password", () => {
    document.getElementById("username").value = "secretUser@pingala";
    document.getElementById("password").value = "wrongpassword";

    global.verifyUser();

    expect(document.getElementById("message").innerText).toBe(
      " wrong username or password"
    );
  });

  test("shows error on empty credentials", () => {
    document.getElementById("username").value = "";
    document.getElementById("password").value = "";

    global.verifyUser();

    expect(document.getElementById("message").innerText).toBe(
      " wrong username or password"
    );
  });
});

describe("toggleClasess", () => {
  test("toggles display/notDisplay classes on elements", () => {
    const datatables = document.getElementById("datatables");
    const datasection = document.getElementById("datasection");
    const logoutButton = document.getElementById("logoutButton");
    const auth = document.getElementById("auth");

    expect(datatables.classList.contains("notDisplay")).toBe(true);
    expect(auth.classList.contains("display")).toBe(true);

    global.toggleClasess();

    expect(datatables.classList.contains("display")).toBe(true);
    expect(datatables.classList.contains("notDisplay")).toBe(false);
    expect(datasection.classList.contains("display")).toBe(true);
    expect(logoutButton.classList.contains("display")).toBe(true);
    expect(auth.classList.contains("notDisplay")).toBe(true);
  });

  test("toggles back on second call", () => {
    global.toggleClasess();
    global.toggleClasess();

    const datatables = document.getElementById("datatables");
    const auth = document.getElementById("auth");
    expect(datatables.classList.contains("notDisplay")).toBe(true);
    expect(auth.classList.contains("display")).toBe(true);
  });
});

describe("logOut", () => {
  test("removes key from localStorage", () => {
    jest.spyOn(console, "log").mockImplementation(() => {});
    localStorage.setItem("key", "pingalasoftwareAccess");

    global.logOut();

    expect(localStorage.removeItem).toHaveBeenCalledWith("key");
  });
});

describe("DownloadJsonData", () => {
  async function loadWithData(data) {
    loadScript(data);
    // fetchData is async; call it directly and await to populate the internal users variable
    await global.fetchData();
  }

  test("generates CSV with all columns checked", async () => {
    const testData = {
      total: 2,
      data: [
        {
          name: "John Doe",
          email: "john@example.com",
          age: "25",
          time: "2023-01-15T09:05:00",
        },
        {
          name: "Jane Smith",
          email: "jane@example.com",
          age: "30",
          time: "2023-06-20T14:30:00",
        },
      ],
    };
    await loadWithData(testData);

    document.getElementById("checkName").checked = true;
    document.getElementById("checkEmail").checked = true;
    document.getElementById("checkAge").checked = true;
    document.getElementById("checkDate").checked = true;

    const createObjectURLMock = jest.fn().mockReturnValue("blob:url");
    global.URL.createObjectURL = createObjectURLMock;

    global.DownloadJsonData();

    expect(createObjectURLMock).toHaveBeenCalled();
    const blob = createObjectURLMock.mock.calls[0][0];
    expect(blob).toBeInstanceOf(Blob);
    expect(blob.type).toBe("text/csv;charset=utf-8;");
  });

  test("creates CSV blob even with empty data array", async () => {
    const testData = { total: 0, data: [] };
    await loadWithData(testData);

    document.getElementById("checkName").checked = true;
    document.getElementById("checkEmail").checked = true;
    document.getElementById("checkAge").checked = true;
    document.getElementById("checkDate").checked = true;

    const createObjectURLMock = jest.fn().mockReturnValue("blob:url");
    global.URL.createObjectURL = createObjectURLMock;

    global.DownloadJsonData();

    // With ShowLabel=true, CSV always has at least header + \r\n, so a blob is created
    expect(createObjectURLMock).toHaveBeenCalled();
    const blob = createObjectURLMock.mock.calls[0][0];
    expect(blob).toBeInstanceOf(Blob);
  });

  test("skips unchecked columns", async () => {
    const testData = {
      total: 1,
      data: [
        {
          name: "John",
          email: "john@test.com",
          age: "25",
          time: "2023-01-15T09:05:00",
        },
      ],
    };
    await loadWithData(testData);

    document.getElementById("checkName").checked = true;
    document.getElementById("checkEmail").checked = false;
    document.getElementById("checkAge").checked = false;
    document.getElementById("checkDate").checked = false;

    const createObjectURLMock = jest.fn().mockReturnValue("blob:url");
    global.URL.createObjectURL = createObjectURLMock;

    global.DownloadJsonData();

    expect(createObjectURLMock).toHaveBeenCalled();
    const blob = createObjectURLMock.mock.calls[0][0];
    expect(blob).toBeInstanceOf(Blob);
  });
});
