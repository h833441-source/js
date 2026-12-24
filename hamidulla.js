const title = document.querySelector("#title")

const beforeText = document.createElement("p")
beforeText.textContent = "Before Text"
const afterText = document.createElement("p")
afterText.textContent = "after Text"

title.before(beforeText)
title.after(afterText)