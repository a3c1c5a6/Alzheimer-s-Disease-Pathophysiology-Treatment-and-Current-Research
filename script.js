function toggleDark() {
    document.body.classList.toggle("dark");
}

function startTest() {
    document.getElementById("words").style.display = "none";

    setTimeout(function () {
        document.getElementById("quiz").style.display = "block";
    }, 8000);
}

function checkMemory() {
    let answer = document.getElementById("answer").value.toLowerCase();
    let score = 0;

    const words = ["apple", "river", "book", "chair", "flower"];

    words.forEach(function(word) {
        if (answer.includes(word)) {
            score++;
        }
    });

    document.getElementById("result").innerHTML =
        "Quiz Score: " + score + "/5";
}

window.onload = function(){
    setTimeout(()=>{
        document.getElementById("loader").style.display="none";
    },1500);
};

window.addEventListener("scroll",()=>{
    let winScroll=document.body.scrollTop || document.documentElement.scrollTop;
    let height=document.documentElement.scrollHeight-document.documentElement.clientHeight;
    let scrolled=(winScroll/height)*100;
    document.getElementById("progress-bar").style.width=scrolled+"%";
});

const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{
    let current="";

    sections.forEach(section=>{
        const sectionTop=section.offsetTop-150;
        if(pageYOffset>=sectionTop){
            current=section.getAttribute("id");
        }

        if(section.getBoundingClientRect().top < window.innerHeight-100){
            section.classList.add("show");
        }
    });

    navLinks.forEach(link=>{
        link.classList.remove("active");
        if(link.getAttribute("href")==="#"+current){
            link.classList.add("active");
        }
    });
});