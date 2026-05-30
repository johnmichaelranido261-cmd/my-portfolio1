const typing = document.getElementById("typing");

const words = [
    "BSIT 3rd Year Student",
    "Web Developer",
    "Cash Flow System Developer",
    "Future IT Professional"
];

let i = 0;
let j = 0;
let isDeleting = false;

function type() {

    let word = words[i];

    if (!isDeleting) {

        typing.textContent = word.substring(0, j++);

        if (j > word.length) {
            isDeleting = true;
            setTimeout(type, 1000);
            return;
        }

    } else {

        typing.textContent = word.substring(0, j--);

        if (j < 0) {
            isDeleting = false;
            i++;

            if (i === words.length) {
                i = 0;
            }
        }
    }

    setTimeout(type, isDeleting ? 80 : 120);
}

type();