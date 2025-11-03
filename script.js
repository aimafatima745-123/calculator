const display = document.getElementById('display');
const buttons = document.querySelectorAll('.buttons button');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.textContent;

    if (button.id === 'clear') {
      display.value = '';
    } else if (button.id === 'del') {
      display.value = display.value.slice(0, -1);
    } else if (button.id === 'equal') {
      try {
        display.value = new Function('return ' + formatInput(display.value))();
      } catch {
        display.value = 'Error';
      }
    } else {
      display.value += value;
    }
  });
});

function formatInput(input) {
  return input.replace(/%/g, '/100');
}
