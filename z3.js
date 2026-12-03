async function getPosts() {
    try {
        let a = await fetch("https://jsonplaceholder.typicode.com/posts");
        a = await a.json();
        a.sort(function (x, y) {
            return y.title.length - x.title.length;
        });
        console.log("Посты:", a);
    } catch (e) {
        console.log(e);
    }
}
async function getComments() {
    try {
        let a = await fetch("https://jsonplaceholder.typicode.com/comments");
        a = await a.json();
        a.sort(function (x, y) {
            return x.name.localeCompare(y.name);
        });
        console.log("Комментарии:", a);
    } catch (e) {
        console.log(e);
    }
}
async function getUsers() {
    try {
        let a = await fetch("https://jsonplaceholder.typicode.com/users");
        a = await a.json();
        a = a.map(function (x) {
            return {
                id: x.id,
                name: x.name,
                username: x.username,
                email: x.email,
                phone: x.phone
            };
        });
        console.log("Пользователи:", a);
    } catch (e) {
        console.log(e);
    }
}
async function getTodos() {
    try {
        let a = await fetch("https://jsonplaceholder.typicode.com/todos");
        a = await a.json();
        a = a.filter(function (x) {
            return !x.completed;
        });
        console.log("Незавершённые задачи:", a);
    } catch (e) {
        console.log(e);
    }
}
getPosts();
getComments();
getUsers();
getTodos();