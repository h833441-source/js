function updateDateTime() {
  const date = new Date();

  document.querySelector("#date").textContent =
    date.toLocaleDateString("uz-UZ");

//   document.querySelector("#time").textContent =
//     date.toLocaleTimeString("uz-UZ");

    document.querySelector("#date").textContent = date;
}

updateDateTime();


setInterval(updateDateTime, 1000);
