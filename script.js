function convertTemp(select, idC, idF, idK) {
    const val = parseFloat(select.value);

    if (select.id === 'tcomumc') {
        document.getElementById(idC).value = val + '°C';
        document.getElementById(idF).value = (val * 9 / 5 + 32) + '°F';
        document.getElementById(idK).value = (val + 273.15) + 'K';
    } else if (select.id === 'tcomumf') {
        document.getElementById(idF).value = val + '°F';
        document.getElementById(idC).value = ((val - 32) * 5 / 9).toFixed(2) + '°C';
        document.getElementById(idK).value = ((val - 32) * 5 / 9 + 273.15).toFixed(2) + 'K';
    } else if (select.id === 'tcomumk') {
        document.getElementById(idK).value = val + 'K';
        document.getElementById(idC).value = (val - 273.15).toFixed(2) + '°C';
        document.getElementById(idF).value = ((val - 273.15) * 9 / 5 + 32).toFixed(2) + '°F';
    }
}

// Inputs em tempo real
const cInput = document.getElementById('celsius');
const fInput = document.getElementById('fahrenheit');
const kInput = document.getElementById('kelvin');

cInput.addEventListener('input', () => {
    if (cInput.value === '') { fInput.value = ''; kInput.value = ''; return; }
    const val = parseFloat(cInput.value);
    if (!isNaN(val)) {
        fInput.value = (val*9/5+32).toFixed(2)+'°F';
        kInput.value = (val+273.15).toFixed(2)+'K';
    }
});

fInput.addEventListener('input', () => {
    if (fInput.value === '') { cInput.value = ''; kInput.value = ''; return; }
    const val = parseFloat(fInput.value);
    if (!isNaN(val)) {
        cInput.value = ((val-32)*5/9).toFixed(2)+'°C';
        kInput.value = ((val-32)*5/9+273.15).toFixed(2)+'K';
    }
});

kInput.addEventListener('input', () => {
    if (kInput.value === '') { cInput.value = ''; fInput.value = ''; return; }
    const val = parseFloat(kInput.value);
    if (!isNaN(val)) {
        cInput.value = (val-273.15).toFixed(2)+'°C';
        fInput.value = ((val-273.15)*9/5+32).toFixed(2)+'°F';
    }
});
