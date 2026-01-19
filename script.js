let btn = document.querySelector('#btn');
let title = document.querySelector('input[type="text"]');
let paragraph = document.querySelector('textarea#paragrafo');
let date = new Date();
let formatDate = date.toLocaleDateString();


btn.addEventListener ('click', function() {
    let article = document.createElement('article');
    let h2 = document.createElement('h2');
    let p = document.createElement('p');
    let data = document.createElement('data');

    h2.innerText = title.value;
    p.innerText = paragraph.value;
    data.innerText = formatDate;

    article.appendChild(h2);
    article.appendChild(p);
    article.appendChild(data);

    document.body.appendChild(article);

    title.value = '';
    paragraph.value = '';

    if (title.value === '' || paragraph.value === '') {
        alert('Per favore, compila entrambi i campi prima di creare un articolo.');
    }
})