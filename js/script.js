const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");
const playBtn = document.getElementById("playBtn");
const playBtn2 = document.getElementById("playBtn2");
const createBtn = document.getElementById("createBtn");
const board = document.getElementById("board");
const message = document.getElementById("message");

let selected = -1;

menuBtn.addEventListener("click", function () {
    if (navLinks.classList.contains("show")) {
        navLinks.classList.remove("show");
    } else {
        navLinks.classList.add("show");
    }
});

loginBtn.addEventListener("click", function () {
    alert("Login page coming soon!");
});

signupBtn.addEventListener("click", function () {
    alert("Welcome! Your account is being created.");
});

playBtn.addEventListener("click", function () {
    alert("Finding an opponent... Get ready to play!");
});

playBtn2.addEventListener("click", function () {
    alert("Starting a new game. Good luck!");
});

createBtn.addEventListener("click", function () {
    alert("Welcome! Your account is being created.");
});

function makeBoard() {
    let backRank = ["\u265C", "\u265E", "\u265D", "\u265B", "\u265A", "\u265D", "\u265E", "\u265C"];
    let pawn = "\u265F\uFE0E";
    let html = "";

    for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
            let n = row * 8 + col;
            let colour = "dark";
            if ((row + col) % 2 === 0) {
                colour = "light";
            }

            let piece = "";
            let pieceClass = "";

            if (row === 0) {
                piece = backRank[col];
                pieceClass = "black-piece";
            } else if (row === 1) {
                piece = pawn;
                pieceClass = "black-piece";
            } else if (row === 6) {
                piece = pawn;
                pieceClass = "white-piece";
            } else if (row === 7) {
                piece = backRank[col];
                pieceClass = "white-piece";
            }

            html = html + '<div class="square ' + colour + ' ' + pieceClass + '" id="sq' + n + '" onclick="clickSquare(' + n + ')">' + piece + '</div>';
        }
    }

    board.innerHTML = html;
}

function clickSquare(n) {
    let letters = "abcdefgh";
    let col = n % 8;
    let row = Math.floor(n / 8);
    let name = letters[col] + (8 - row);

    if (selected !== -1) {
        document.getElementById("sq" + selected).classList.remove("selected");
    }

    if (selected === n) {
        selected = -1;
        message.textContent = "No square selected.";
    } else {
        document.getElementById("sq" + n).classList.add("selected");
        selected = n;
        message.textContent = "You selected square " + name;
    }
}

makeBoard();