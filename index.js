const colorChangeButton = document.getElementById("colorchange");
colorChangeButton.addEventListener("click", () => {
    document.body.style.backgroundColor = getRandomColor();
});
function getRandomColor(){
    const letters = '0123456789ABCDEF';
    let color = '#';
    for(let i = 0; i<6; i++){
        color=color+letters[Math.floor(Math.random()*16)];
    }
    return color;
};