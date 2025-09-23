const $container = document.querySelector("#container");
const $emptyTemplate = document.querySelector("#empty-card-template");
const $filledTemplate = document.querySelector("#filled-card-template");

function renderEmptyCard(instance) {
  const $emptyCard = $emptyTemplate.content
    .querySelector("div")
    .cloneNode(true);
  $emptyCard.id = instance.id;
  const $input = $emptyCard.querySelector("input");
  $input.removeAttribute("id");
  const $text = $emptyCard.querySelector("textarea");
  $text.removeAttribute("id");

  $container.appendChild($emptyCard);
}

function renderFilledCard(instance) {
  const $currentCard = document.querySelector(`#${instance.id}`);
  $currentCard.innerHTML = "";

  const $filledCard = $filledTemplate.content.cloneNode(true);
  const $title = $filledCard.querySelector("h2");
  $title.textContent = instance.title;
  const $description = $filledCard.querySelector("p");
  $description.textContent = instance.description;
  const $date = $filledCard.querySelector("time");
  $date.textContent = instance.dueDate;
  if (instance.checkList) {
    const $checklist = document.createElement("checkbox");
    $filledCard.appendChild($checklist);
  }

  $currentCard.appendChild($filledCard);
}

export { renderEmptyCard, renderFilledCard };
