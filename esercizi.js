// Snack 1
// function getPostTitle(id) {
//   return new Promise((resolve, reject) => {
//     fetch(`https://dummyjson.com/posts/${id}`)
//       .then((response) => response.json())
//       .then((data) => resolve(data.title))
//       .catch((err) => reject(err));
//   });
// }
// getPostTitle(1)
//   .then((title) => console.log(title))
//   .catch((err) => console.log(err));

// Bonus
// function getPost(id) {
//   return new Promise((resolve, reject) => {
//     fetch(`https://dummyjson.com/posts/${id}`)
//       .then((res) => res.json())
//       .then((post) => {
//         return fetch(`https://dummyjson.com/users/${post.userId}`);
//       })
//       .then((res) => res.json())
//       .then((user) => resolve(user))
//       .catch((err) => reject(err));
//   });
// }
// getPost(1)
//   .then((user) => console.log(user))
//   .catch((err) => console.log(err));

// function lanciaDado() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       const probabile = Math.random();
//       if (probabile < 0.2) {
//         reject("dado incastrato");
//       } else {
//         const risultato = Math.floor(Math.random() * 6) + 1;
//         resolve(risultato);
//       }
//     }, 3000);
//   });
// }

// lanciaDado()
//   .then((data) => console.log(data))
//   .catch((err) => console.log(err));
