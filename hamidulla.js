
let userChoice = Number(prompt("Tanlang: 1 — Tosh, 2 — Qaychi, 3 — Qog‘oz"));


let compChoice = Math.floor(Math.random() * 3) + 1;

let userName = "";
let compName = "";


switch (userChoice) {
  case 1:
    userName = "Tosh";
    break;
  case 2:
    userName = "Qaychi";
    break;
  case 3:
    userName = "Qog‘oz";
    break;
  default:
    userName = "Noto‘g‘ri tanlov";
}

// Kompyuter tanlovini nomga aylantirish
switch (compChoice) {
  case 1:
    compName = "Tosh";
    break;
  case 2:
    compName = "Qaychi";
    break;
  case 3:
    compName = "Qog‘oz";
    break;
}

if (userName === "Noto‘g‘ri tanlov") {
  alert("Iltimos, faqat 1, 2 yoki 3 sonini kiriting!");
} else {
  let natija = "";

  if (userChoice === compChoice) {
    natija = "Durang!";
  } else if (
    (userChoice === 1 && compChoice === 2) ||
    (userChoice === 2 && compChoice === 3) ||
    (userChoice === 3 && compChoice === 1)
  ) {
    natija = "Siz yutdingiz!";
  } else {
    natija = "Kompyuter yutdi!";
  }

  alert(`Siz: ${userName}\nKompyuter: ${compName}\nNatija: ${natija}`);
}
