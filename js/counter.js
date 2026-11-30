'use strict';

function createButton(id, symbol, label, style) {
  const button = document.createElement('button');
  button.type = 'button';
  button.id = id;
  button.classList.add('counter-button', style);
  button.textContent = symbol;
  button.setAttribute('aria-label', label);
  return button;
}

function createCounter(container) {
  let count = 0;

  const label = document.createElement('span');
  label.id = 'value-label';
  label.className = 'value-label';
  label.textContent = 'Valore attuale';

  const value = document.createElement('output');
  value.className = 'counter-value';
  value.setAttribute('aria-labelledby', label.id);
  value.setAttribute('aria-atomic', 'true');

  const decrease = createButton('decrease', '−', 'Diminuisci di uno', 'decrease');
  const increase = createButton('increase', '+', 'Aumenta di uno', 'increase');
  value.htmlFor.add(decrease.id, increase.id);

  const display = document.createElement('div');
  display.className = 'counter-display';
  display.append(label, value);

  const controls = document.createElement('div');
  controls.className = 'counter-controls';
  controls.append(decrease, increase);

  function renderValue() {
    value.value = String(count);
  }

  function changeValue(step) {
    count += step;
    renderValue();
  }

  decrease.addEventListener('click', () => changeValue(-1));
  increase.addEventListener('click', () => changeValue(1));

  container.className = 'counter';
  container.append(display, controls);
  renderValue();
}

createCounter(document.getElementById('counter'));
