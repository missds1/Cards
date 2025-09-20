// https://68c7b9ad5d8d9f514732c30b.mockapi.io/api/v1/user

// Формат данных для регистрации
// {
//   username: "username",
//   password: "password"
// }


const formRegName = document.querySelector(".register-form")


formRegName.addEventListener("submit", (e) => {
    e.preventDefault();

    const info = {
        username: document.querySelector(".form-group #username").value,
        password: document.querySelector(".register-form #password").value    
    }
    fetch("https://68c7b9ad5d8d9f514732c30b.mockapi.io/api/v1/user", {
    method: "POST",
    headers: {
      "Content-type": "application/json",
    },
    body: JSON.stringify(info),
  })
    .then((response) => {
      if (response.ok) response.json();
      else throw new Error(response.statusText);
    })
    .catch(() => {
        alert("Произошла ошибка")
    })
    .then(() => {

        alert("Вы успешно зарегистрировались!")
    });
    console.log(info);
    
})