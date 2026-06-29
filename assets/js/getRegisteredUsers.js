document.getElementById("download").addEventListener("click", DownloadJsonData);
document.getElementById("logout").addEventListener("click", logOut);
document.getElementById("submitPassword").addEventListener("click", verifyUser);

var xmlHttp = new XMLHttpRequest();
let users = {};
if (sessionStorage.getItem("authToken")) {
  fetchData();
  toggleClasess();
}

async function fetchData() {
  xmlHttp.open(
    "GET",
    "https://pl-reg.herokuapp.com/ledgermail-pre-registrations",
    false
  );
  xmlHttp.send(null);
  users = await JSON.parse(xmlHttp.responseText);
  document.getElementById("count").textContent = users.total;
  let row = document.getElementById("dataTable");

  for (let i = 0; i < users.total; i++) {
    let tr = document.createElement("tr");

    var tdIndex = document.createElement("td");
    tdIndex.textContent = i + 1;
    var tdName = document.createElement("td");
    tdName.textContent = users.data[i].name;
    var tdEmail = document.createElement("td");
    tdEmail.textContent = users.data[i].email;
    var tdAge = document.createElement("td");
    tdAge.textContent = users.data[i].age;
    var tdTime = document.createElement("td");
    tdTime.textContent = formatDate(new Date(users.data[i].time));
    tr.appendChild(tdIndex);
    tr.appendChild(tdName);
    tr.appendChild(tdEmail);
    tr.appendChild(tdAge);
    tr.appendChild(tdTime);
    row.appendChild(tr);
  }
  row.innerHTML;
}

function verifyUser() {
  var username = document.getElementById("username").value;
  var password = document.getElementById("password").value;
  if (!username || !password) {
    document.getElementById("message").innerText =
      " please enter username and password";
    return;
  }

  fetch("https://pl-reg.herokuapp.com/verify-admin", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: username, password: password }),
  })
    .then(function (response) {
      if (response.ok) {
        return response.json();
      }
      throw new Error("Authentication failed");
    })
    .then(function (data) {
      if (data && data.authenticated) {
        sessionStorage.setItem("authToken", data.token);
        fetchData();
        toggleClasess();
      } else {
        document.getElementById("message").innerText =
          " wrong username or password";
      }
    })
    .catch(function () {
      document.getElementById("message").innerText =
        " wrong username or password";
    });
}

function logOut() {
  sessionStorage.removeItem("authToken");
  toggleClasess();
}

function toggleClasess() {
  var datable = document.getElementById("datatables");
  var datasection = document.getElementById("datasection");
  var logoutButton = document.getElementById("logoutButton");

  var auth = document.getElementById("auth");
  datable.classList.toggle("notDisplay");
  datable.classList.toggle("display");
  logoutButton.classList.toggle("display");
  logoutButton.classList.toggle("notDisplay");
  datasection.classList.toggle("notDisplay");
  datasection.classList.toggle("display");
  auth.classList.toggle("display");
  auth.classList.toggle("notDisplay");
}

function formatDate(date) {
  var hours = date.getHours();
  var minutes = date.getMinutes();
  var ampm = hours >= 12 ? "pm" : "am";
  hours = hours % 12;
  hours = hours ? hours : 12;
  minutes = minutes < 10 ? "0" + minutes : minutes;
  var strTime = hours + ":" + minutes + " " + ampm;
  return (
    date.getDate() +
    "/" +
    (date.getMonth() + 1) +
    "/" +
    date.getFullYear() +
    "  " +
    strTime
  );
}

function DownloadJsonData() {
  var name = document.getElementById("checkName").checked;
  var email = document.getElementById("checkEmail").checked;
  var age = document.getElementById("checkAge").checked;
  var date = document.getElementById("checkDate").checked;

  var JSONData = users.data,
    FileTitle = "registered_users",
    ShowLabel = true;
  var arrData = typeof JSONData != "object" ? JSON.parse(JSONData) : JSONData;
  var CSV = "";
  if (ShowLabel) {
    var row = "";
    for (var index in arrData[0]) {
      if (
        (index === "name" && !name) ||
        (index === "email" && !email) ||
        (index === "age" && !age) ||
        (index === "time" && !date)
      ) {
        continue;
      }

      row += index + ",";
    }
    row = row.slice(0, -1);
    CSV += row + "\r\n";
  }
  for (var i = 0; i < arrData.length; i++) {
    var row = "";
    for (var index in arrData[i]) {
      if (
        (index === "name" && !name) ||
        (index === "email" && !email) ||
        (index === "age" && !age) ||
        (index === "time" && !date)
      ) {
        continue;
      }
      if (String(index) === "time") {
        row += '"' + formatDate(new Date(arrData[i][index])) + '",';
      } else row += '"' + arrData[i][index] + '",';
    }
    row.slice(0, row.length - 1);
    CSV += row + "\r\n";
  }
  if (CSV == "") {
    alert("Invalid data");
    return;
  }
  var filename = FileTitle;
  var blob = new Blob([CSV], {
    type: "text/csv;charset=utf-8;",
  });
  if (navigator.msSaveBlob) {
    navigator.msSaveBlob(blob, filename);
  } else {
    var link = document.createElement("a");
    if (link.download !== undefined) {
      var url = URL.createObjectURL(blob);
      link.setAttribute("href", url);
      link.style = "visibility:hidden";
      link.download = filename + ".csv";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  }
}
