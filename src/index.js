import "./styles.css";
import { renderEmptyCard, renderFilledCard, renderFromStorage } from "./render";
import { storageAvailable, updateStorage } from "./storage";

let reminders = [];

if (storageAvailable("localStorage")) {
  if (localStorage.getItem("reminders") !== null) {
    reminders = JSON.parse(localStorage.getItem("reminders"));
    for (let i = 0; i < reminders.length; i++) {
      renderFromStorage(reminders[i]);
    }
  }
}

class Note {
  constructor(checkList) {
    this.title = "";
    this.checkList = checkList;
    this.id = "a" + crypto.randomUUID();
  }
}

const $createNoteButton = document.querySelector("#note-button");
$createNoteButton.addEventListener("click", () => {
  const note = new Note(false);
  reminders.push(note);
  renderEmptyCard(note);
});
document.addEventListener("change", (e) => {
  let note = {};
  for (let i = 0; i < reminders.length; i++) {
    if (reminders[i].id === e.target.parentNode.id) {
      note = reminders[i];
    }
  }
  renderFilledCard(e.target, note);
  updateStorage(reminders);
});
const $container = document.querySelector("#container");
$container.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete")) {
    for (let i = 0; i < reminders.length; i++) {
      if (reminders[i].id === e.target.parentNode.id) {
        reminders.splice(i, 1);
      }
    }
    e.target.parentNode.remove();
    updateStorage(reminders);
  }
});
