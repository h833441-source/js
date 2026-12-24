const title = document.querySelector("#title")
const newTitle = document.createElement("h2")

newTitle.textContent = "Новый заголовок"

title.replaceWith(newTitle)