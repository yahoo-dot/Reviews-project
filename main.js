const reviews =[
    {
        id : 1,
        name : "Interstellar",
        director : "Christopher Nolan",
        info : "Interstellar is a 2014 epic science fiction film directed and co-written by Christopher Nolan, following a team of astronauts who travel through a wormhole near Saturn in search of a new home for humanity.",
        img : "https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
    },
    {
        id : 2,
        name : "The Godfather",
        director : "Albert S.Ruddy",
        info : "The Godfather is a landmark 1972 American crime film directed by Francis Ford Coppola, adapted from Mario Puzo's 1969 novel of the same name. Widely considered one of the greatest films in cinema history, it kicked off a legendary trilogy that redefined the gangster genre.",
        img : "https://m.media-amazon.com/images/M/MV5BNGEwYjgwOGQtYjg5ZS00Njc1LTk2ZGEtM2QwZWQ2NjdhZTE5XkEyXkFqcGc@._V1_.jpg",
    },
    {
        id : 3,
        name : "The Dark Knight",
        director : "Christopher Nolan",
        info : "The Dark Knight is a 2008 superhero crime thriller directed by Christopher Nolan and the second installment in The Dark Knight Trilogy.",
        img : "https://upload.wikimedia.org/wikipedia/en/1/1c/The_Dark_Knight_%282008_film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
    },
     {
        id : 4,
        name : "Inception",
        director : "Christopher Nolan",
        info : "Inception is a 2010 sci-fi action heist thriller written and directed by Christopher Nolan, following a thief who enters shared dreams to plant an idea instead of stealing one.",
        img : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbY-KG6to1c6TnWtwLvFbPva_pqcffh7UlWiOCjmUFuA&s=10",
    },
    {
        id : 5,
        name : "The Shawshank Redemption",
        director : "Frank Darabont",
        info : "The Shawshank Redemption (1994) is a prison drama directed and written by Frank Darabont, based on Stephen King's 1982 novella Rita Hayworth and Shawshank Redemption. It follows wrongfully convicted banker Andy Dufresne over roughly two decades at Shawshank State Penitentiary as he builds a lasting friendship with fellow inmate Ellis 'Red' Redding while navigating brutal guards and institutional corruption.",
        img : "https://upload.wikimedia.org/wikipedia/en/8/81/ShawshankRedemptionMoviePoster.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
    },
     {
        id : 6,
        name : "Fight Club",
        director : "David Fincher",
        info : "Fight Club is a 1999 psychological drama/thriller directed by David Fincher, starring Edward Norton, Brad Pitt, and Helena Bonham Carter, adapted from Chuck Palahniuk's 1996 novel.",
        img : "https://m.media-amazon.com/images/M/MV5BOTgyOGQ1NDItNGU3Ny00MjU3LTg2YWEtNmEyYjBiMjI1Y2M5XkEyXkFqcGc@._V1_.jpg",
    },
    
];
const img = document.getElementById("person-img");
const name = document.getElementById("name");
const director = document.getElementById("director");
const info = document.getElementById("info");

const prevBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");
const randomBtn = document.querySelector(".random-btn");

let currentItem = 0;

// load initial item
window.addEventListener("DOMContentLoaded",function () {
    const item = reviews[currentItem];
    img.src = item.img;
    name1.textContent = item.name;
    director.textContent = item.director;
    info.textContent = item.info;
});
// show person based on item
function showperson(person){
    const item = reviews[person];
    img.src = item.img;
    name1.textContent = item.name;
    director.textContent = item.director;
    info.textContent = item.info;
}
// show next person
nextBtn.addEventListener('click',function(){
    currentItem++;
    if (currentItem > reviews.length -1) {
        currentItem = 0;
    }
    showperson(currentItem);
})
// show prev person
prevBtn.addEventListener('click',function(){
    currentItem--;
    if (currentItem < 0) {
        currentItem = reviews.length -1;
    }
    showperson(currentItem);
})
// show random person
randomBtn.addEventListener('click',function(){
    currentItem = Math.floor(Math.random() * reviews.length);
    showperson(currentItem);
})