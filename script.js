
const container = document.querySelector('.container');
const gridSize = 16;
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

