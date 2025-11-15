
const colorInput = document.getElementById('colorInput');
const colorBox = document.getElementById('colorBox');
const colorValue = document.getElementById('colorValue');
const colorHistory = document.getElementById('colorHistory');
const historyEmpty = document.getElementById('historyEmpty');
const saveBtn = document.getElementById('saveBtn');
const clearBtn = document.getElementById('clearBtn');


let colors = JSON.parse(localStorage.getItem('savedColors')) || [];

document.addEventListener('DOMContentLoaded', () => {
  
    const initialColor = '#3498db';
    colorInput.value = initialColor;
    updateColor(initialColor);
    renderHistory();
});


colorInput.addEventListener('change', (e) => {
    const color = e.target.value;
    updateColor(color);
});


colorInput.addEventListener('input', (e) => {
    const color = e.target.value;
    updateColor(color);
});


function updateColor(color) {
    colorBox.style.backgroundColor = color;
    colorValue.textContent = color.toUpperCase();
    document.body.style.background = `linear-gradient(135deg, ${color} 0%, ${adjustColor(color, -30)} 100%)`;
}

function adjustColor(color, percent) {
    const num = parseInt(color.replace('#', ''), 16);
    const amt = Math.round(2.55 * percent);
    const R = Math.max(0, Math.min(255, (num >> 16) + amt));
    const G = Math.max(0, Math.min(255, (num >> 8 & 0x00FF) + amt));
    const B = Math.max(0, Math.min(255, (num & 0x0000FF) + amt));
    return '#' + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1);
}


saveBtn.addEventListener('click', () => {
    const currentColor = colorInput.value.toUpperCase();
    
   
    if (!colors.includes(currentColor)) {
        colors.unshift(currentColor);
     
        if (colors.length > 20) {
            colors.pop();
        }
        
        localStorage.setItem('savedColors', JSON.stringify(colors));
        renderHistory();
    }
});


clearBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to clear all saved colors?')) {
        colors = [];
        localStorage.setItem('savedColors', JSON.stringify(colors));
        renderHistory();
    }
});


function renderHistory() {
    colorHistory.innerHTML = '';
    
    if (colors.length === 0) {
        historyEmpty.style.display = 'block';
        return;
    }
    
    historyEmpty.style.display = 'none';
    
    colors.forEach((color, index) => {
        const colorItem = document.createElement('div');
        colorItem.className = 'color-item';
        colorItem.style.backgroundColor = color;
        
       
        if (color === colorInput.value.toUpperCase()) {
            colorItem.classList.add('active');
        }
        
       
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = '×';
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            colors.splice(index, 1);
            localStorage.setItem('savedColors', JSON.stringify(colors));
            renderHistory();
        });
        
        
        colorItem.addEventListener('click', () => {
            colorInput.value = color;
            updateColor(color);
            renderHistory();
        });
        
        colorItem.appendChild(deleteBtn);
        colorHistory.appendChild(colorItem);
    });
}
