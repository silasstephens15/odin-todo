import "./styles.css";
import { renderEmptyCard, renderFilledCard, renderFromStorage } from "./render";
import { storageAvailable, updateStorage } from "./storage";

let projects = { default: [] };
let project = "default";

if (storageAvailable("localStorage")) {
  if (localStorage.getItem("projects") !== null) {
    projects = JSON.parse(localStorage.getItem("projects"));
    for (let i = 0; i < projects[project].length; i++) {
      renderFromStorage(projects[project][i]);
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
  projects[project].push(note);
  renderEmptyCard(note);
});
document.addEventListener("change", (e) => {
  let note = {};
  for (let i = 0; i < projects[project].length; i++) {
    if (projects[project][i].id === e.target.parentNode.id) {
      note = projects[project][i];
    }
  }
  renderFilledCard(e.target, note);
  updateStorage(projects);
});
const $container = document.querySelector("#container");
$container.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete")) {
    for (let i = 0; i < projects[project].length; i++) {
      if (projects[project][i].id === e.target.parentNode.id) {
        projects[project].splice(i, 1);
      }
    }
    e.target.parentNode.remove();
    updateStorage(projects);
  }
});
