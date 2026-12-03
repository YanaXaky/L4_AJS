function get(url, done) {
    let x = new XMLHttpRequest();
    x.open("GET", url);
    x.onload = function () {
        if (x.status === 200) {
            done(null, JSON.parse(x.responseText));
        } else {
            done("Ошибка запроса");
        }
    };
    x.onerror = function () {
        done("Ошибка сети");
    };
    x.send();
}
function getPosts() {
    get("https://jsonplaceholder.typicode.com/posts", function (e, a) {
        if (e) return console.log(e);
        a.sort(function (x, y) {
            return y.title.length - x.title.length;
        });
        console.log("Посты:", a);
    });
}
function getComments() {
    get("https://jsonplaceholder.typicode.com/comments", function (e, a) {
        if (e) return console.log(e);
        a.sort(function (x, y) {
            return x.name.localeCompare(y.name);
        });
        console.log("Комментарии:", a);
    });
}
getPosts();
getComments();