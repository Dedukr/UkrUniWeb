// Базовий JavaScript для обробки форм
// Очікування завантаження DOM
document.addEventListener("DOMContentLoaded", function () {
  // Отримання посилань на форми
  const loginForm = document.getElementById("loginForm");
  const registrationForm = document.getElementById("registrationForm");

  // Обробка форми авторизації
  if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
      event.preventDefault(); // Запобігаємо стандартній відправці форми

      // Отримання значень полів
      const email = document.getElementById("login-email").value.trim();
      const password = document.getElementById("login-password").value;
      const rememberMe = document.getElementById("remember-me").checked;
      const sessionType = document.querySelector(
        'input[name="session-type"]:checked'
      ).value;

      // Базова валідація
      if (!email || !password) {
        alert("Будь ласка, заповніть всі обов'язкові поля!");
        return false;
      }

      if (password.length < 6) {
        alert("Пароль повинен містити мінімум 6 символів!");
        return false;
      }

      // Валідація email
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        alert("Будь ласка, введіть коректну email адресу!");
        return false;
      }

      // Симуляція відправки даних
      console.log("Дані форми авторизації:", {
        email: email,
        passwordLength: password.length,
        rememberMe: rememberMe,
        sessionType: sessionType,
      });

      alert(
        "Форма авторизації успішно відправлена!\nEmail: " +
          email +
          "\nТип сесії: " +
          sessionType
      );

      // Очищення форми після успішної відправки (опціонально)
      // loginForm.reset();
    });

    // Обробка кнопки очищення
    loginForm.addEventListener("reset", function () {
      console.log("Форма авторизації очищена");
    });
  }

  // Обробка форми реєстрації
  if (registrationForm) {
    // Заповнення прихованих полів при завантаженні сторінки
    const registrationDateField = registrationForm.querySelector(
      'input[name="registration-date"]'
    );
    const userAgentField = registrationForm.querySelector(
      'input[name="user-agent"]'
    );

    if (registrationDateField) {
      const now = new Date();
      registrationDateField.value = now.toISOString();
    }

    if (userAgentField) {
      userAgentField.value = navigator.userAgent;
    }

    // Перевірка співпадіння паролів в реальному часі
    const passwordField = document.getElementById("reg-password");
    const passwordConfirmField = document.getElementById(
      "reg-password-confirm"
    );

    if (passwordConfirmField) {
      passwordConfirmField.addEventListener("blur", function () {
        validatePasswordMatch();
      });

      passwordField.addEventListener("input", function () {
        if (passwordConfirmField.value) {
          validatePasswordMatch();
        }
      });
    }

    // Функція перевірки співпадіння паролів
    function validatePasswordMatch() {
      const password = passwordField.value;
      const passwordConfirm = passwordConfirmField.value;

      if (passwordConfirm && password !== passwordConfirm) {
        passwordConfirmField.setCustomValidity("Паролі не співпадають!");
        passwordConfirmField.style.borderColor = "#ff0000";
      } else {
        passwordConfirmField.setCustomValidity("");
        passwordConfirmField.style.borderColor = "";
      }
    }

    // Обробка події submit форми реєстрації
    registrationForm.addEventListener("submit", function (event) {
      event.preventDefault(); // Запобігаємо стандартній відправці форми

      // Отримання значень полів
      const name = document.getElementById("reg-name").value.trim();
      const surname = document.getElementById("reg-surname").value.trim();
      const email = document.getElementById("reg-email").value.trim();
      const phone = document.getElementById("reg-phone").value.trim();
      const password = document.getElementById("reg-password").value;
      const passwordConfirm = document.getElementById(
        "reg-password-confirm"
      ).value;
      const birthdate = document.getElementById("reg-birthdate").value;
      const course = document.getElementById("reg-course").value;
      const specialty = document.getElementById("reg-specialty").value;
      const interests = document.getElementById("reg-interests").value.trim();
      const experience = document.getElementById("reg-experience").value;
      const level = document.querySelector('input[name="level"]:checked');
      const terms = document.getElementById("reg-terms").checked;

      // Валідація обов'язкових полів
      if (
        !name ||
        !surname ||
        !email ||
        !password ||
        !birthdate ||
        !course ||
        !specialty
      ) {
        alert("Будь ласка, заповніть всі обов'язкові поля!");
        return false;
      }

      // Валідація email
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        alert("Будь ласка, введіть коректну email адресу!");
        return false;
      }

      // Валідація пароля
      if (password.length < 8) {
        alert("Пароль повинен містити мінімум 8 символів!");
        return false;
      }

      // Перевірка співпадіння паролів
      if (password !== passwordConfirm) {
        alert("Паролі не співпадають!");
        return false;
      }

      // Валідація імені та прізвища (тільки літери)
      const namePattern = /^[А-Яа-яA-Za-z\s]+$/;
      if (!namePattern.test(name)) {
        alert("Ім'я може містити тільки літери та пробіли!");
        return false;
      }

      if (!namePattern.test(surname)) {
        alert("Прізвище може містити тільки літери та пробіли!");
        return false;
      }

      // Перевірка умов використання
      if (!terms) {
        alert("Ви повинні погодитися з умовами використання!");
        return false;
      }

      // Перевірка вибору мов програмування
      const selectedLanguages = registrationForm.querySelectorAll(
        'input[name="languages"]:checked'
      );
      if (selectedLanguages.length === 0) {
        alert("Будь ласка, оберіть принаймні одну мову програмування!");
        return false;
      }

      // Перевірка рівня знань
      if (!level) {
        alert("Будь ласка, оберіть рівень знань!");
        return false;
      }

      // Збір даних про вибрані мови програмування
      const languages = Array.from(selectedLanguages).map(function (checkbox) {
        return checkbox.value;
      });

      // Симуляція відправки даних
      const formData = {
        name: name,
        surname: surname,
        email: email,
        phone: phone || "не вказано",
        passwordLength: password.length,
        birthdate: birthdate,
        course: course,
        specialty: specialty,
        interests: interests || "не вказано",
        experience: experience,
        languages: languages,
        level: level.value,
        newsletter: document.getElementById("reg-newsletter").checked,
        website: document.getElementById("reg-website").value || "не вказано",
      };

      console.log("Дані форми реєстрації:", formData);

      // Показ повідомлення про успіх
      alert(
        "Реєстрація успішна!\n\n" +
          "Ім'я: " +
          name +
          " " +
          surname +
          "\n" +
          "Email: " +
          email +
          "\n" +
          "Курс: " +
          course +
          "\n" +
          "Спеціальність: " +
          specialty +
          "\n" +
          "Рівень: " +
          level.value +
          "\n" +
          "Мови програмування: " +
          languages.join(", ")
      );

      // Очищення форми після успішної відправки (опціонально)
      // registrationForm.reset();
    });

    // Обробка кнопки очищення форми реєстрації
    registrationForm.addEventListener("reset", function () {
      console.log("Форма реєстрації очищена");
      // Скидання стилів валідації
      if (passwordConfirmField) {
        passwordConfirmField.style.borderColor = "";
        passwordConfirmField.setCustomValidity("");
      }
    });

    // Валідація текстового поля інтересів (перевірка максимальної довжини)
    const interestsField = document.getElementById("reg-interests");
    if (interestsField) {
      interestsField.addEventListener("input", function () {
        const maxLength = 500;
        const currentLength = this.value.length;
        const remaining = maxLength - currentLength;

        // Оновлення підказки про залишок символів
        let hint = this.parentElement.querySelector("small");
        if (!hint) {
          hint = document.createElement("small");
          this.parentElement.appendChild(hint);
        }
        hint.textContent = "Залишилось символів: " + remaining;

        // Зміна кольору при наближенні до ліміту
        if (remaining < 50) {
          hint.style.color = "#ff0000";
        } else if (remaining < 100) {
          hint.style.color = "#ff8800";
        } else {
          hint.style.color = "#000000";
        }

        // Обмеження введення
        if (currentLength > maxLength) {
          this.value = this.value.substring(0, maxLength);
        }
      });
    }

    // Валідація номера телефону в реальному часі
    const phoneField = document.getElementById("reg-phone");
    if (phoneField) {
      phoneField.addEventListener("blur", function () {
        const phonePattern = /^[\+]?[0-9\s\-\(\)]+$/;
        if (this.value && !phonePattern.test(this.value)) {
          this.setCustomValidity("Введіть коректний номер телефону!");
          this.style.borderColor = "#ff0000";
        } else {
          this.setCustomValidity("");
          this.style.borderColor = "";
        }
      });
    }
  }

  // Плавна прокрутка до форм при кліку на посилання
  const authLinks = document.querySelectorAll(".auth-link");
  authLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      const targetId = this.getAttribute("href");
      if (targetId.startsWith("#")) {
        event.preventDefault();
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }
    });
  });
});
