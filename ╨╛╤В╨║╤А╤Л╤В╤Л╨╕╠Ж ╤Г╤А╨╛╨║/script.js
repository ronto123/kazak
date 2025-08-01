const messages = [
    "Мама, папа, вы — мои самые любимые и важные люди на свете.",
    "Спасибо вам за заботу, тепло и поддержку каждый день.",
    "Вы учите меня доброте, силе, любви и честности.",
    "Я так сильно вас люблю! 💖",
    "Этот маленький сюрприз я сделал(а), чтобы сказать: вы лучшие родители на свете!"
  ];

  let currentMessage = 0;

  // Показ очередного сообщения
  function showMessage() {
    const messageBox = document.getElementById('message');
    const para = document.createElement('p');
    para.textContent = messages[currentMessage];
    messageBox.appendChild(para);
    messageBox.style.display = 'block';

    currentMessage++;

    // Если все фразы показаны — запускаем финал
    if (currentMessage === messages.length) {
      document.querySelector('button').style.display = 'none';
      showFinalEffect();
    }

    // Включаем музыку
    document.getElementById('bgMusic').play();
  }

  // Показ финального текста и запуск фейерверков
  function showFinalEffect() {
    const final = document.getElementById('final');
    final.classList.remove('hidden');
    document.body.style.background = "radial-gradient(circle, #ffe3e3, #ff9a9e)";
    launchFireworks();
  }

  // Анимация фейерверков
  function launchFireworks() {
    const canvas = document.getElementById("fireworks");
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles = [];

    // Создание одной частицы фейерверка
    function createParticle(x, y) {
      const colors = ["#ff4b5c", "#ffe066", "#6a0572", "#3c40c6", "#0be881"];
      return {
        x,
        y,
        radius: Math.random() * 2 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        velocityX: (Math.random() - 0.5) * 6,
        velocityY: (Math.random() - 0.5) * 6,
        alpha: 1
      };
    }

    // Взрыв фейерверка
    function explode(x, y) {
      for (let i = 0; i < 30; i++) {
        particles.push(createParticle(x, y));
      }
    }

    // Обновление позиций частиц
    function updateParticles() {
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.velocityX;
        p.y += p.velocityY;
        p.alpha -= 0.01;

        // Удаляем если исчезло
        if (p.alpha <= 0) {
          particles.splice(i, 1);
        }
      }
    }

    // Отрисовка всех частиц
    function drawParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      });
      ctx.globalAlpha = 1;
    }

    // Запуск анимации
    function loop() {
      updateParticles();
      drawParticles();
      requestAnimationFrame(loop);
    }

    // Взрыв при клике мышкой
    canvas.addEventListener("click", e => {
      explode(e.clientX, e.clientY);
    });

    // Автоматический фейерверк каждые 1.5 секунды
    setInterval(() => {
      explode(Math.random() * canvas.width, Math.random() * canvas.height);
    }, 1500);

    loop(); // Начинаем анимацию
  }