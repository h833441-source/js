// const screen = document.querySelector("#screen")

// screen.setAttribute("src", "Снимок экрана 2026-12-16 125625.png")
// screen.setAttribute("alt", "New screen")

// const screen = document.querySelector("#screen")

// const ScreenSrc = screen.getAttribute("src")
// console.log(ScreenSrc);



const link = document.querySelector("#link")

const adress = link.getAttribute("href")

if (adress === "https://www.google.com/?hl=ru") {
  console.log("это ссылка гугла");
  
}else{
  console.log("это не гугл ссылка");
  
}