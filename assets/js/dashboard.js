document.getElementById("refresh").addEventListener("click", getData);

async function getData() {
  var refreshBtn = document.getElementById("refresh");
  refreshBtn.disabled = true;
  refreshBtn.style.color = "grey";

  try {
    var response = await fetch("https://pl-reg.herokuapp.com/user-count", {
      method: "GET",
    });

    if (!response.ok) {
      throw new Error("Server responded with status: " + response.status);
    }

    var data = await response.json();
    if (data && data.totalRegistrations !== undefined) {
      document.getElementById("totalSignups").innerHTML = data.totalRegistrations;
    } else {
      console.error("Unexpected response format:", data);
    }
  } catch (error) {
    console.error("Failed to fetch user count:", error);
    var totalSignups = document.getElementById("totalSignups");
    if (totalSignups) {
      totalSignups.innerHTML = "Error loading data";
    }
  } finally {
    refreshBtn.disabled = false;
    refreshBtn.style.color = "white";
  }
}

getData();
