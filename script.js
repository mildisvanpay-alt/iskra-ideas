const ideas = [
  {
    title: "Трекер привычек",
    text: "Создай простую страницу, где можно отмечать выполненные привычки за день. Начни с одной недели и нескольких привычек."
  },
  {
    title: "Планировщик перерывов",
    text: "Сделай таймер, который напоминает отвлечься от экрана, размяться и отдохнуть."
  },
  {
    title: "Генератор названий",
    text: "Придумай небольшой инструмент, который сочетает случайные слова и помогает назвать проект, команду или вымышленного героя."
  },
  {
    title: "Список уютных дел",
    text: "Собери идеи для спокойного вечера: почитать, нарисовать, приготовить что-нибудь вкусное или прогуляться."
  },
  {
    title: "Мини-викторина",
    text: "Подготовь пять вопросов на любимую тему и покажи результат в конце. Можно начать с кино, музыки или космоса."
  },
  {
    title: "Случайная цветовая палитра",
    text: "Сгенерируй несколько сочетающихся цветов и покажи их коды, чтобы ими было удобно пользоваться в дизайне."
  },
  {
    title: "Помощник для разминки",
    text: "Показывай короткое упражнение для перерыва: потянуться, пройтись или дать отдых глазам."
  },
  {
    title: "Дневник маленьких побед",
    text: "Добавь поле, куда человек сможет записать одно хорошее дело или достижение за сегодня."
  }
];

const button = document.querySelector("#idea-button");
const heading = document.querySelector("#idea-heading");
const ideaText = document.querySelector("#idea-text");
let previousIdeaIndex = -1;

button.addEventListener("click", () => {
  let ideaIndex;

  do {
    ideaIndex = Math.floor(Math.random() * ideas.length);
  } while (ideas.length > 1 && ideaIndex === previousIdeaIndex);

  previousIdeaIndex = ideaIndex;
  heading.textContent = ideas[ideaIndex].title;
  ideaText.textContent = ideas[ideaIndex].text;
});
