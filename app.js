const select = document.getElementById('month-select');
const output = document.getElementById('output');

select.addEventListener('change', function () {
  const month = this.value;
  if (month) {
    output.textContent = 'You selected: ' + month;
  } else {
    output.textContent = '';
  }
});