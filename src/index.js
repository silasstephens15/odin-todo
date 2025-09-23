import "./styles.css";
import { renderEmptyCard, renderFilledCard } from "./render";

let reminders = [];

class Note {
  constructor(checkList) {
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
      let note = reminders[i];
    }
  }
  renderFilledCard(e.target, note);
});
document.addEventListener("change", (e) => {});
