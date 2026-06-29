/**
 * @jest-environment jsdom
 */
const fs = require("fs");
const path = require("path");

function setupDOM() {
  document.body.innerHTML = `
    <!-- updateProblem elements -->
    <div id="security" class="show"></div>
    <div id="securityIcon"></div>
    <div id="privacy" class="show"></div>
    <div id="privacyIcon"></div>
    <div id="encryption" class="show"></div>
    <div id="encryptionIcon"></div>
    <div id="centralized" class="show"></div>
    <div id="centralizedIcon"></div>

    <!-- updateWhy elements -->
    <div id="whyReplacement" class="show"></div>
    <div id="whyReplacementIcon"></div>
    <div id="whySecurity" class="show"></div>
    <div id="whySecurityIcon"></div>
    <div id="whyEncryption" class="show"></div>
    <div id="whyEncryptionIcon"></div>
    <div id="whyDecentralization" class="show"></div>
    <div id="whyDecentralizationIcon"></div>

    <!-- Interoperability elements -->
    <div id="signUp" class="show"></div>
    <div id="signUpIcon"></div>
    <div id="interface" class="show"></div>
    <div id="interfaceIcon"></div>
    <div id="isolation" class="show"></div>
    <div id="isolationIcon"></div>
    <div id="receive" class="show"></div>
    <div id="receiveIcon"></div>
  `;
}

function loadScript() {
  setupDOM();
  const code = fs.readFileSync(
    path.resolve(__dirname, "../assets/js/whyDataToggle.js"),
    "utf-8"
  );
  (0, eval)(code);
}

beforeEach(() => {
  loadScript();
});

describe("updateProblem", () => {
  test("adds rotate class to selected feature icon", () => {
    global.updateProblem("security");
    expect(
      document.getElementById("securityIcon").classList.contains("rotate")
    ).toBe(true);
  });

  test("removes show class from non-selected features", () => {
    global.updateProblem("security");
    expect(
      document.getElementById("privacy").classList.contains("show")
    ).toBe(false);
    expect(
      document.getElementById("encryption").classList.contains("show")
    ).toBe(false);
    expect(
      document.getElementById("centralized").classList.contains("show")
    ).toBe(false);
  });

  test("toggles from rotate to revert on second call", () => {
    global.updateProblem("security");
    expect(
      document.getElementById("securityIcon").classList.contains("rotate")
    ).toBe(true);

    global.updateProblem("security");
    expect(
      document.getElementById("securityIcon").classList.contains("revert")
    ).toBe(true);
    expect(
      document.getElementById("securityIcon").classList.contains("rotate")
    ).toBe(false);
  });

  test("switches active feature when calling with different feature", () => {
    global.updateProblem("security");
    expect(
      document.getElementById("securityIcon").classList.contains("rotate")
    ).toBe(true);

    global.updateProblem("privacy");
    expect(
      document.getElementById("privacyIcon").classList.contains("rotate")
    ).toBe(true);
    expect(
      document.getElementById("securityIcon").classList.contains("revert")
    ).toBe(true);
    expect(
      document.getElementById("security").classList.contains("show")
    ).toBe(false);
  });

  test("reverts previously rotated icons of non-selected features", () => {
    document.getElementById("privacyIcon").classList.add("rotate");

    global.updateProblem("security");

    expect(
      document.getElementById("privacyIcon").classList.contains("rotate")
    ).toBe(false);
    expect(
      document.getElementById("privacyIcon").classList.contains("revert")
    ).toBe(true);
  });
});

describe("updateWhy", () => {
  test("adds rotate class to selected feature icon", () => {
    global.updateWhy("whyReplacement");
    expect(
      document.getElementById("whyReplacementIcon").classList.contains("rotate")
    ).toBe(true);
  });

  test("removes show class from non-selected features", () => {
    global.updateWhy("whySecurity");
    expect(
      document.getElementById("whyReplacement").classList.contains("show")
    ).toBe(false);
    expect(
      document.getElementById("whyEncryption").classList.contains("show")
    ).toBe(false);
    expect(
      document.getElementById("whyDecentralization").classList.contains("show")
    ).toBe(false);
  });

  test("toggles from rotate to revert on second call", () => {
    global.updateWhy("whySecurity");
    global.updateWhy("whySecurity");

    expect(
      document.getElementById("whySecurityIcon").classList.contains("revert")
    ).toBe(true);
    expect(
      document.getElementById("whySecurityIcon").classList.contains("rotate")
    ).toBe(false);
  });

  test("reverts previously rotated icons when switching feature", () => {
    global.updateWhy("whyReplacement");
    global.updateWhy("whyEncryption");

    expect(
      document.getElementById("whyReplacementIcon").classList.contains("revert")
    ).toBe(true);
    expect(
      document.getElementById("whyEncryptionIcon").classList.contains("rotate")
    ).toBe(true);
  });
});

describe("Interoperability", () => {
  test("adds rotate class to selected feature icon", () => {
    global.Interoperability("signUp");
    expect(
      document.getElementById("signUpIcon").classList.contains("rotate")
    ).toBe(true);
  });

  test("removes show class from non-selected features", () => {
    global.Interoperability("interface");
    expect(
      document.getElementById("signUp").classList.contains("show")
    ).toBe(false);
    expect(
      document.getElementById("isolation").classList.contains("show")
    ).toBe(false);
    expect(
      document.getElementById("receive").classList.contains("show")
    ).toBe(false);
  });

  test("toggles from rotate to revert on second call", () => {
    global.Interoperability("receive");
    global.Interoperability("receive");

    expect(
      document.getElementById("receiveIcon").classList.contains("revert")
    ).toBe(true);
    expect(
      document.getElementById("receiveIcon").classList.contains("rotate")
    ).toBe(false);
  });

  test("switching features reverts previous icon", () => {
    global.Interoperability("signUp");
    global.Interoperability("isolation");

    expect(
      document.getElementById("signUpIcon").classList.contains("revert")
    ).toBe(true);
    expect(
      document.getElementById("isolationIcon").classList.contains("rotate")
    ).toBe(true);
  });

  test("all non-selected features lose show class", () => {
    global.Interoperability("receive");

    expect(
      document.getElementById("signUp").classList.contains("show")
    ).toBe(false);
    expect(
      document.getElementById("interface").classList.contains("show")
    ).toBe(false);
    expect(
      document.getElementById("isolation").classList.contains("show")
    ).toBe(false);
  });
});
