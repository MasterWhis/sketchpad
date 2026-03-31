
const container = document.querySelector('.container');
const cells = document.querySelector('.cells')
let gridSize = 16;
function createGrid(gridSize){
const totalCells = gridSize * gridSize;
container.innerHTML = "";
for (let i = 0; i < totalCells; i++){
    const cells = document.createElement('div');

    cells.classList.add('cells');

    const flexBasisNum =(960 - (gridSize * 2)) / gridSize
    cells.style.flexBasis = `${flexBasisNum}px`

    //Change color when hover
    cells.addEventListener('mouseover', () => {
        cells.style.backgroundColor = 'red';
    });

    container.appendChild(cells);

};
}


const btn = document.querySelector('.btn');
btn.addEventListener('click', (e) => {
    const newSize = prompt('How big do you like it?', 16);
    createGrid(newSize);
})