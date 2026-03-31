
const container = document.querySelector('.container');

const btn = document.querySelector('.btn');
btn.addEventListener('click', () => {
    let newSize = prompt('How big do you want it', 16);
    createGrid(newSize);
})  

function createGrid(gridSize){
const totalCells = gridSize * gridSize;
for (let i = 0; i < totalCells; i++){
    const cells = document.createElement('div');
    cells.classList.add('cells');

    //Change color when hover
    cells.addEventListener('mouseover', () => {
        cells.style.backgroundColor = 'red';
    });


    container.appendChild(cells);
};
}