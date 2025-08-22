console.log('external file')

// option 2 to handle event
function makeYellow() {
    document.body.style.backgroundColor = 'yellow';

}

function makeRed() {
    document.body.style.backgroundColor = 'red';
}

// option 3: get Element by Id and then set onclick
const btnMakeBlue = document.getElementById('btn-make-blue');
btnMakeBlue.onclick = function makeBlue() {
    document.body.style.backgroundColor = 'blue';
}

// option 3: different version

const btnmakepurple = document.getElementById('btn-make-purple')
console.log(btnmakepurple);
// console.log(btnMakeBlue);
btnmakepurple.onclick = makepurple;


function makepurple() {
    document.body.style.backgroundColor = 'purple';
}