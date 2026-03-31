
const container = document.querySelector('.container');
const gridSize = 16;
const totalCells = gridSize * gridSize;
const flexBasisNum =(960 - (gridSize * 2)) / gridSize

for (let i = 0; i < totalCells; i++){
    const cells = document.createElement('div');
    cells.classList.add('cells');
    cells.style.flexBasis = `${flexBasisNum}px`

    //Change color when hover
    cells.addEventListener('mouseover', () => {
        cells.style.backgroundColor = 'red';
    });


    container.appendChild(cells);
};

