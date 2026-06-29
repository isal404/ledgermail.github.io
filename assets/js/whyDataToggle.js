/**
 * Generic accordion toggle for collapsible sections.
 * Closes all sibling items and toggles the rotate/revert icon on the active one.
 *
 * @param {string} feature  - The base ID of the clicked item (e.g. "security").
 * @param {string[]} ids    - All sibling base IDs in the same accordion group.
 */
function toggleAccordion(feature, ids) {
  for (var i = 0; i < ids.length; i++) {
    var icon = document.getElementById(ids[i] + "Icon");
    if (ids[i] === feature) {
      if (icon.classList.contains("rotate")) {
        icon.classList.add("revert");
        icon.classList.remove("rotate");
      } else {
        icon.classList.add("rotate");
        icon.classList.remove("revert");
      }
      continue;
    }
    document.getElementById(ids[i]).classList.remove("show");
    if (icon.classList.contains("rotate")) {
      icon.classList.remove("rotate");
      icon.classList.add("revert");
    }
  }
}

var problemIds = ["security", "privacy", "encryption", "centralized"];
var whyIds = ["whyReplacement", "whySecurity", "whyEncryption", "whyDecentralization"];
var interoperabilityIds = ["signUp", "interface", "isolation", "receive"];

function updateProblem(feature) {
  toggleAccordion(feature, problemIds);
}

function updateWhy(feature) {
  toggleAccordion(feature, whyIds);
}

function Interoperability(feature) {
  toggleAccordion(feature, interoperabilityIds);
}
