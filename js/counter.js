'use strict';

const STORAGE_KEY = 'contatore-js:value';

function createButton(id, text, label = text) {
  const button = document.createElement('button');
  button.type = 'button';
  button.id = id;
  button.className = 'counter-button';
  button.textContent = text;
  button.setAttribute('aria-label', label);
  return button;
}

function readSavedValue() {
  try {
    const savedValue = localStorage.getItem(STORAGE_KEY);
    return /^-?\d+$/.test(savedValue) ? BigInt(savedValue) : null;
  } catch {
    return null;
  }
}

function createCounter(container) {
  const savedValue = readSavedValue();
  let count = savedValue ?? 0n;

  const label = document.createElement('span');
  label.id = 'value-label';
  label.className = 'value-label';
  label.textContent = 'Valore attuale';

  const value = document.createElement('output');
  value.className = 'counter-value';
  value.setAttribute('aria-labelledby', label.id);
  value.setAttribute('aria-atomic', 'true');

  const display = document.createElement('div');
  display.className = 'counter-display';
  display.append(label, value);

  const decrease = createButton('decrease', '−', 'Diminuisci di 1');
  const increase = createButton('increase', '+', 'Aumenta di 1');
  const reset = createButton('reset', 'Reset');
  value.htmlFor.add(decrease.id, increase.id, reset.id);

  const controls = document.createElement('div');
  controls.className = 'counter-controls';
  controls.append(decrease, increase);

  const step = document.createElement('select');
  step.append(new Option('1', '1'), new Option('5', '5'));

  const stepLabel = document.createElement('label');
  stepLabel.className = 'step-setting';
  stepLabel.append('Passo', step);

  const remember = document.createElement('input');
  remember.type = 'checkbox';
  remember.setAttribute('role', 'switch');
  remember.checked = savedValue !== null;

  const rememberSwitch = document.createElement('span');
  rememberSwitch.className = 'remember-switch';
  rememberSwitch.setAttribute('aria-hidden', 'true');

  const rememberLabel = document.createElement('label');
  rememberLabel.className = 'remember-setting';
  rememberLabel.append('Ricorda il valore su questo browser', remember, rememberSwitch);

  const settings = document.createElement('div');
  settings.className = 'counter-settings';
  settings.append(stepLabel, reset, rememberLabel);

  const storageStatus = document.createElement('p');
  storageStatus.className = 'storage-status';
  storageStatus.setAttribute('role', 'status');

  function renderValue() {
    value.value = String(count);
  }

  function savePreference() {
    try {
      if (remember.checked) {
        localStorage.setItem(STORAGE_KEY, String(count));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
      storageStatus.textContent = '';
      return true;
    } catch {
      storageStatus.textContent = 'Impossibile aggiornare il valore salvato.';
      return false;
    }
  }

  function setValue(nextValue) {
    count = nextValue;
    renderValue();
    if (remember.checked) {
      savePreference();
    }
  }

  function changeValue(direction) {
    setValue(count + direction * BigInt(step.value));
  }

  step.addEventListener('change', () => {
    const suffix = step.value === '1' ? '' : step.value;
    decrease.textContent = '−' + suffix;
    increase.textContent = '+' + suffix;
    decrease.setAttribute('aria-label', 'Diminuisci di ' + step.value);
    increase.setAttribute('aria-label', 'Aumenta di ' + step.value);
  });
  decrease.addEventListener('click', () => changeValue(-1n));
  increase.addEventListener('click', () => changeValue(1n));
  reset.addEventListener('click', () => setValue(0n));
  remember.addEventListener('change', () => {
    if (!savePreference()) {
      remember.checked = !remember.checked;
    }
  });

  container.classList.add('counter');
  container.append(display, controls, settings, storageStatus);
  renderValue();
}

createCounter(document.getElementById('counter'));
