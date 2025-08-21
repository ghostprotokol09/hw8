let users = [
  {id: 1, name: "Geeks"},
  {id: 2, name: "Students"},
  {id: 3, name: "Agamurat"}
];

let user = users.find(u => u.id === 2);
console.log(user);

let filtered = users.filter(u => u.id > 1);
console.log(filtered);