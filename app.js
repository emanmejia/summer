const select = document.getElementById('month-select');
const seasonSelect = document.getElementById('season-select');
const resetButton = document.getElementById('reset-button');
const output = document.getElementById('output');

const monthToSeason = {
  December: 'Winter', January: 'Winter', February: 'Winter',
  March: 'Spring', April: 'Spring', May: 'Spring',
  June: 'Summer', July: 'Summer', August: 'Summer',
  September: 'Autumn', October: 'Autumn', November: 'Autumn',
};

function updateConstraints() {
  const allowedSeason = monthToSeason[select.value];
  for (const option of seasonSelect.options) {
    if (!option.value) continue;
    option.disabled = !!allowedSeason && option.value !== allowedSeason;
  }
  if (allowedSeason && seasonSelect.value && seasonSelect.value !== allowedSeason) {
    seasonSelect.value = '';
  }

  const allowedMonthSeason = seasonSelect.value;
  for (const option of select.options) {
    if (!option.value) continue;
    option.disabled = !!allowedMonthSeason && monthToSeason[option.value] !== allowedMonthSeason;
  }
  if (allowedMonthSeason && select.value && monthToSeason[select.value] !== allowedMonthSeason) {
    select.value = '';
  }
}

function updateOutput() {
  const month = select.value;
  const season = seasonSelect.value;
  const parts = [];
  if (month) parts.push('month: ' + month);
  if (season) parts.push('season: ' + season);
  output.textContent = parts.length ? 'You selected ' + parts.join(', ') : '';
}

function handleChange() {
  updateConstraints();
  updateOutput();
}

select.addEventListener('change', handleChange);
seasonSelect.addEventListener('change', handleChange);
resetButton.addEventListener('click', function () {
  select.value = '';
  seasonSelect.value = '';
  updateConstraints();
  updateOutput();
});