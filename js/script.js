// Выбираем все ссылки в navbar
const navLinks = document.querySelectorAll("nav ul li a");

// Для каждой ссылки добавляем событие клика
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault(); // Отменяем стандартное поведение ссылки (чтобы не прыгать сразу к section)

    // Получаем значение href ссылки, например: #pagetwo
    // link.getAttribute("href") -> "#pagetwo"
    // link.getAttribute("href").replace("#", "") -> "pagetwo" // убираем решётку (#) из href
    const targetClass = link.getAttribute("href").replace("#", "");

    // Находим элемент на странице, соответствующий классу из href
    const targetElement = document.querySelector(`.${targetClass}`);
    // Это тот div, к которому будем скроллить, например:
    // <div class="pagetwo pageAll">Lorem...</div>

    if (targetElement) {
      // Скролл к нужному элементу
      targetElement.scrollIntoView({
        behavior: "smooth", // Плавное прокручивание вместо мгновенного прыжка
        block: "start", // Элемент будет выровнен по верхнему краю видимой области
        inline: "nearest", // Если элемент горизонтально прокручивается, он станет ближайшим видимым
      });

      // Дополнительно:
      // behavior: "smooth" → делает прокрутку анимированной
      // block: "start" → определяет вертикальное выравнивание элемента после скролла
      // inline: "nearest" → определяет горизонтальное выравнивание
      // Можно использовать также block: "center" для центрирования элемента на экране
    }
  });
});
