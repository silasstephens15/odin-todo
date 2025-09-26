import "./styles.css";
import {
  renderEmptyCard,
  renderFilledCard,
  renderFromStorage,
  renderProjects,
} from "./render";
import { storageAvailable, updateStorage } from "./storage";
import { findUpcomingReminders } from "./utilities";

let projects = { default: [] };
let project = "default";
const $container = document.querySelector("#container");
let upcomingReminders = [];

if (storageAvailable("localStorage")) {
  if (localStorage.getItem("projects") !== null) {
    projects = JSON.parse(localStorage.getItem("projects"));
    if (Object.keys(projects).length === 0) {
      projects["default"] = [];
    } else {
      project = Object.keys(projects)[0];
      upcomingReminders = findUpcomingReminders(projects);
    }
    for (let i = 0; i < projects[project].length; i++) {
      renderFromStorage(projects[project][i]);
    }
    renderProjects(projects);
  } else {
    projects = { default: [] };
    renderProjects(projects);
  }
}

class Note {
  constructor(checkList) {
    this.title = "";
    this.checkList = checkList;
    this.id = "a" + crypto.randomUUID();
  }
}
const $createNoteButton = document.createElement("button");
$createNoteButton.id = "note-button";
$createNoteButton.textContent = "Create Note";

document.addEventListener("click", (e) => {
  const $popup = document.querySelector("dialog");
  if (Object.keys(projects).includes(e.target.textContent)) {
    $container.innerHTML = "";
    project = e.target.textContent;
    const $buttons = document.querySelectorAll(".project");
    for (let i = 0; i < $buttons.length; i++) {
      $buttons[i].style["background-color"] = "var(--indigo)";
      $buttons[i].style["color"] = "var(--mint)";
    }
    e.target.style["background-color"] = "var(--blue)";
    e.target.style["color"] = "var(--indigo)";
    for (let i = 0; i < projects[project].length; i++) {
      renderFromStorage(projects[project][i]);
    }
    $container.appendChild($createNoteButton);
  }
  if (
    Object.keys(projects).includes(e.target.id) &&
    Object.keys(projects).length > 1
  ) {
    delete projects[e.target.id];
    $container.innerHTML = "";
    updateStorage(projects);
    renderProjects(projects);
    $container.appendChild($createNoteButton);
  }
  switch (e.target.id) {
    case "note-button":
      const note = new Note(false);
      if (Object.keys(projects).includes(project)) {
        projects[project].push(note);
      } else {
        project = Object.keys(projects)[0];
        projects[project].push(note);
        updateStorage(projects);
      }
      renderEmptyCard(note);
      break;
    case "project-button":
      $popup.showModal();
      break;
    case "add-project":
      e.preventDefault();
      project = document.querySelector("#new-project-input").value;
      projects[project] = [];
      $popup.close();
      renderProjects(projects);
      updateStorage(projects);
      break;
    case "close-modal":
      $popup.close();
      break;
  }
});
$container.addEventListener("change", (e) => {
  let note = {};
  for (let i = 0; i < projects[project].length; i++) {
    if (projects[project][i].id === e.target.parentNode.id) {
      note = projects[project][i];
    }
  }
  renderFilledCard(e.target, note);
  updateStorage(projects);
});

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
