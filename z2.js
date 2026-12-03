function getUsers() {
    fetch("https://jsonplaceholder.typicode.com/users")
        .then(function (r) {
            return r.json();
        })
        .then(function (a) {
            return a.map(function (x) {
                return {
                    id: x.id,
                    name: x.name,
                    username: x.username,
                    email: x.email,
                    phone: x.phone
                };
            });
        })
        .then(function (a) {
            console.log("Пользователи:", a);
        })
        .catch(function (e) {
            console.log(e);
        });
}
function getTodos() {
    fetch("https://jsonplaceholder.typicode.com/todos")
        .then(function (r) {
            return r.json();
        })
        .then(function (a) {
            return a.filter(function (x) {
                return !x.completed;
            });
        })
        .then(function (a) {
            console.log("Незавершённые задачи:", a);
        })
        .catch(function (e) {
            console.log(e);
        });
}
getUsers();
getTodos();