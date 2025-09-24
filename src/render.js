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

function renderFilledCard($target, instance) {
  const $card = $target.parentNode;
  switch (true) {
    case $target.classList.contains("title"):
      const $title = document.createElement("h2");
      $title.textContent = $target.value;
      instance.title = $target.value;
      $card.prepend($title);
      break;
    case $target.classList.contains("text"):
      const $text = document.createElement("p");
      $text.textContent = $target.value;
      instance.description = $target.value;
      $target.insertAdjacentElement("afterend", $text);
      break;
    case $target.classList.contains("date"):
      const $date = document.createElement("date");
      $date.textContent = $target.value;
      instance.dueDate = $target.value;
      $target.insertAdjacentElement("afterend", $date);
  }
  $target.remove();
}

function renderFromStorage(instance) {
  const $card = $filledTemplate.content.querySelector("div").cloneNode(true);
  $card.id = instance.id;
  const $title = $card.querySelector("h2");
  $title.textContent = instance.title;
  const $text = $card.querySelector("p");
  $text.textContent = instance.description;
  const $date = $card.querySelector("date");
  $date.textContent = instance.dueDate;

  $container.appendChild($card);
}

function renderProjects(projects) {
  const $left = document.querySelector(".projects");
  $left.innerHTML = "";
  const projectKeys = Object.keys(projects);
  for (let i = 0; i < projectKeys.length; i++) {
    const $buttonContainer = document.createElement("div");
    const $button = document.createElement("button");
    const $delete = document.createElement("button");
    $delete.textContent = "Delete";
    $delete.id = projectKeys[i];
    $button.classList.add("project");
    $button.textContent = projectKeys[i];
    $buttonContainer.appendChild($button);
    $buttonContainer.appendChild($delete);
    $left.prepend($buttonContainer);
  }
}

export { renderEmptyCard, renderFilledCard, renderFromStorage, renderProjects };
