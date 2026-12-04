'use strict';

const STORAGE_KEY = 'contatore-js:value';

function createButton(id, text) {
  const button = document.createElement('button');
  button.type = 'button';
  button.id = id;
  button.className = 'counter-button';
  button.textContent = text;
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
  let stepSize;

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

  const decrease = createButton('decrease', '−');
  const increase = createButton('increase', '+');
  const reset = createButton('reset', 'Reset');
  value.htmlFor.add(decrease.id, increase.id, reset.id);

  const controls = document.createElement('div');
  controls.className = 'counter-controls';
  controls.append(decrease, increase);

  const step = document.createElement('select');
  step.append(new Option('1', '1'), new Option('5', '5'), new Option('Personalizzato', 'custom'));

  const stepLabel = document.createElement('label');
  stepLabel.className = 'step-setting';
  stepLabel.append('Passo', step);

  const customStep = document.createElement('input');
  customStep.type = 'text';
  customStep.inputMode = 'numeric';
  customStep.id = 'custom-step';

  const customLabel = document.createElement('label');
  customLabel.htmlFor = customStep.id;
  customLabel.textContent = 'Passo personalizzato';

  const stepHint = document.createElement('span');
  stepHint.id = 'step-hint';
  stepHint.textContent = 'Inserisci un numero intero maggiore di 0.';
  customStep.setAttribute('aria-describedby', stepHint.id);

  const customSetting = document.createElement('div');
  customSetting.className = 'custom-step';
  customSetting.append(customLabel, customStep, stepHint);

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
  settings.append(stepLabel, reset, customSetting, rememberLabel);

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
    setValue(count + direction * stepSize);
  }

  function renderStep() {
    const isCustom = step.value === 'custom';
    const rawStep = isCustom ? customStep.value.trim() : step.value;
    stepSize = /^\d+$/.test(rawStep) ? BigInt(rawStep) : 0n;

    const invalid = stepSize === 0n;
    const suffix = stepSize > 1n && stepSize <= 999n ? String(stepSize) : '';
    const action = invalid ? '' : ' di ' + stepSize;

    customSetting.hidden = !isCustom;
    customStep.setAttribute('aria-invalid', String(invalid && rawStep !== ''));
    decrease.disabled = invalid;
    increase.disabled = invalid;
    decrease.textContent = '−' + suffix;
    increase.textContent = '+' + suffix;
    decrease.setAttribute('aria-label', 'Diminuisci' + action);
    increase.setAttribute('aria-label', 'Aumenta' + action);
  }

  step.addEventListener('change', renderStep);
  customStep.addEventListener('input', renderStep);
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
  renderStep();
  renderValue();
}

createCounter(document.getElementById('counter'));
