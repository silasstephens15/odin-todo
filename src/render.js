const $container = document.querySelector("#container");
const $emptyTemplate = document.querySelector("#empty-card-template");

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

export { renderEmptyCard, renderFilledCard };
