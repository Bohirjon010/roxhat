// const inputIsm = document.querySelector("#ism");
// const inputFl = document.querySelector("#fl");
// const btn = document.querySelector(".btn");
// const desc = document.querySelector(".content");

// let num = 0;

// function Xat() {
//   btn.addEventListener("click", () => {
//     if (inputIsm.value.trim() == "" || inputFl.value.trim() == "") {
//       desc.innerHTML = `<p id="red"> Kechirasiz bo'sh qolgan choylarni toldiring ! </p>`;
//       return;
//     } else if (text(inputIsm.value) === text(inputFl.value)) {
//       desc.innerHTML = `<p id="red">
//       Iltimos faqatgina matn qiriting.</p>`;
//       return(Xat())
//     }
//     num++;
//     desc.innerHTML = `<p id="desc"> Salom, ${inputFl.value} ${inputIsm.value}, siz bizga royxat qoldirganizdan, hursantmiz sizning nabat raqamingiz ${num} chi Iltimoz Kutib turing. </p>`;
//   });
// }

// Xat();
// const inputIsm = document.querySelector("#ism");
// const inputFl = document.querySelector("#fl");
// const btn = document.querySelector(".btn");
// const desc = document.querySelector(".content");

// let num = 0;

// btn.addEventListener("click", () => {

//     if (inputIsm.value.trim() === "" || inputFl.value.trim() === "") {
//         desc.innerHTML = `<p id="red">Kechirasiz, bo'sh joylarni to'ldiring!</p>`;
//         return;
//     }

//     if (/\d/.test(inputIsm.value) || /\d/.test(inputFl.value)) {
//         desc.innerHTML = `<p id="red">Iltimos, faqat matn kiriting.</p>`;
//         return;
//     }

//     num++;

//     desc.innerHTML = `
//         <p id="desc">
//             Salom, ${inputFl.value} ${inputIsm.value}. Bizga ro'yxatdan o'tganingiz uchun rahmat.
//             Sizning navbat raqamingiz: <b>${num}</b>.
//             Iltimos, kutib turing.
//         </p>
//     `;
// });
const inputIsm = document.querySelector("#ism");
const inputFl = document.querySelector("#fl");
const btn = document.querySelector(".btn");
const desc = document.querySelector(".content");

// LocalStorage dan ma'lumotlarni olish
let users = JSON.parse(localStorage.getItem("users")) || [];
let num = users.length;

btn.addEventListener("click", () => {
  if (inputIsm.value.trim() === "" || inputFl.value.trim() === "") {
    desc.innerHTML = `<p id="red">Kechirasiz, bo'sh joylarni to'ldiring!</p>`;
    return;
  }

  if (/\d/.test(inputIsm.value) || /\d/.test(inputFl.value)) {
    desc.innerHTML = `<p id="red">Iltimos, faqat matn kiriting.</p>`;
    return;
  }

  num++;

  const user = {
    id: num,
    ism: inputIsm.value,
    familiya: inputFl.value,
  };

  users.push(user);

  // LocalStorage ga saqlash
  localStorage.setItem("users", JSON.stringify(users));

  desc.innerHTML = `
        <p id="desc">
            Salom, ${user.familiya} ${user.ism}. Bizga ro'yxatdan o'tganingiz uchun rahmat.
            Sizning navbat raqamingiz: <b>${user.id}</b>.
            Iltimos, kutib turing.
        </p>
    `;

  inputIsm.value = "";
  inputFl.value = "";
});
