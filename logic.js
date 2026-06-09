let btns = document.querySelectorAll(".btn");
let msg = document.querySelector(".msg");
let msgContainer = document.querySelector(".msg-container");
let newbtn = document.querySelector(".new-btn");
let resetbtn = document.querySelector(".reset-btn");



let click = 0;
let winpattern = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [2, 5, 8],
    [1, 4, 7],
    [0, 4, 8],
    [2, 4, 6],
];
btns.forEach((btn) => {
    btn.addEventListener("click", () => {
        if (click === 0) {
            btn.innerText = "X";
            click = 1;
        } else {
            btn.innerText = "O";
            click = 0;
        }
        btn.disabled = true;
        checkwinner();
    });
});
const resetgame = () => {
    click = 0;
    msgContainer.classList.add("hide");
    enabledbox();
    for (let btn of btns) {
        btn.innerText = "";
    }

}
const enabledbox = () => {
    for (let btn of btns) {
        btn.disabled = false;
    }
};

const disabledbox = () => {
    for (let btn of btns) {
        btn.disabled = true;
    }
};

const showWinner = (winner) => {
    msg.innerText = `congratulations,
    your winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disabledbox();

};
const checkwinner = () => {

    for (pattern of winpattern) {
        let pos0 = btns[pattern[0]].innerText;
        let pos1 = btns[pattern[1]].innerText;
        let pos2 = btns[pattern[2]].innerText;

        if (pos1 != "" && pos0 === pos1 && pos1 === pos2) {
            console.log("winner", pos1);
            showWinner(pos1);

        }
    }
}
resetbtn.addEventListener("click", resetgame);
newbtn.addEventListener("click", resetgame);
