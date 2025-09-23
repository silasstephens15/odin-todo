import "./styles.css";
import { renderEmptyCard, renderFilledCard } from "./render";

class Note {
  constructor(title, description, dueDate, checkList) {
    this.title = title;
    this.description = description;
    this.dueDate = dueDate;
    this.checkList = checkList;
    this.id = "a" + crypto.randomUUID();
  }
}
