let basket = document.querySelector(".basket");
//make an Event registration on document object to listen for mousemove event
document.addEventListener("mousemove", function (eve) {
  basket.style.left = eve.pageX - basket.width / 2 + "px";
});

//--------------------------------------------------------------------------------------------
let eggs = document.querySelectorAll(".egg");
let score = 0;
let broken = document.querySelector(".broken");
//register an event listener on window object to listen for load event to assign random left position for every egg
window.addEventListener("load", () => {
  eggs.forEach((egg) => {
    egg.style.left =
      parseInt(Math.random() * (window.innerWidth - egg.offsetWidth)) + "px";
    broken.style.display = "none";
  });
});
eggs.forEach((egg) => {
  let move = 0;
  let time = parseInt(Math.random() * 300 + 300);
  setInterval(() => {
    egg.style.transition = " transform 0.6s linear";
    move += 100;
    egg.style.transform = `translate(0,${move}px)`;
    let basketCoord = basket.getBoundingClientRect();
    let eggCoord = egg.getBoundingClientRect();
    if (
      eggCoord.bottom >= basketCoord.top &&
      eggCoord.left >= basketCoord.left &&
      eggCoord.right <= basketCoord.right
    ) {
      egg.style.display = "none";
      score++;
      document.querySelector("p").innerText = `your score is :
       ${score}`;
    }
    if (eggCoord.y > window.innerHeight || egg.style.display == "none") {
      egg.style.display = "block";
      egg.style.transitionDuration = "0s";
      egg.style.left =
        parseInt(Math.random() * (window.innerWidth - egg.offsetWidth)) + "px";
      move = 0;
      egg.style.transform = `translate(0,${move}px)`;
    }

    if (parseInt(eggCoord.bottom) >= window.innerHeight) {
      broken.style.display = "block";
      broken.style.left = eggCoord.left + "px";
    }
  }, time);
});
document.querySelector("button").addEventListener("click", () => {
  alert("your score is " + score);
  window.location.href = "../index.html";
});
