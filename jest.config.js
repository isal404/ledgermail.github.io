module.exports = {
  testEnvironment: "jsdom",
  roots: ["<rootDir>/tests"],
  testMatch: ["**/*.test.js"],
  collectCoverageFrom: [
    "assets/js/*.js",
    "!assets/js/vendor/**",
    "!assets/js/jquery.bundle.js",
    "!assets/js/index.html"
  ]
};
