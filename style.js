const darkModeToggle = document.getElementById('makeDark');
darkModeToggle.onclick = makeDark;

function makeDark() {
    document.body.style.backgroundColor = 'black';
    document.body.style.color = 'white';
};

const btnLight = document.getElementById('makeLight');
btnLight.onclick = function makeLight() {
    document.body.style.backgroundColor = 'white';
    document.body.style.color = 'black';
};

document.getElementById('makeGreen').addEventListener('click', function () {
    document.body.style.backgroundColor = 'green';
    document.body.style.color = 'white';
});