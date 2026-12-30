document.addEventListener('DOMContentLoaded', function () {
  var displayBox = document.querySelector('.display');
  var resultEl = document.getElementById('result');
  var exprEl = document.getElementById('expression');
  var memoryEl = document.getElementById('memory');
  var stateTagEl = document.getElementById('calcStateTag');
  var historyDrawer = document.getElementById('historyDrawer');
  var historyListEl = document.getElementById('historyList');
  var btnToggleHistory = document.getElementById('btnToggleHistory');
  var btnClearHistory = document.getElementById('btnClearHistory');
  var buttons = document.querySelectorAll('.btn');

  var currentInput = '0';
  var tokens = [];
  var memoryValue = null;
  var historyItems = [];
  var resetOnNextDigit = false;
  var justEvaluated = false;
  var hasError = false;

  function formatNumberDisplay(num) {
    if (!Number.isFinite(num)) {
      return null;
    }
    var clean = Math.abs(num) < 1e-12 ? 0 : Number(num.toPrecision(12));
    var raw = String(clean);
    return raw.replace('.', ',');
  }

  function parseDisplayNumber(str) {
    var normalized = String(str || '0').replace(',', '.');
    var parsed = Number(normalized);
    return parsed;
  }

  function setStatus(text) {
    stateTagEl.textContent = text;
  }

  function updateMemoryUI() {
    if (memoryValue === null) {
      memoryEl.textContent = '';
    } else {
      memoryEl.textContent = 'M: ' + formatNumberDisplay(memoryValue);
    }
  }

  function renderExpression() {
    if (tokens.length === 0) {
      if (!justEvaluated) {
        exprEl.textContent = '';
      }
      return;
    }
    var formatted = [];
    for (var i = 0; i < tokens.length; i++) {
      var tk = tokens[i];
      if (typeof tk === 'number') {
        formatted.push(formatNumberDisplay(tk));
      } else {
        formatted.push(tk);
      }
    }
    exprEl.textContent = formatted.join(' ');
  }

  function updateDisplay() {
    resultEl.textContent = currentInput;
    if (hasError) {
      displayBox.classList.add('is-error');
    } else {
      displayBox.classList.remove('is-error');
    }
    updateMemoryUI();
    renderExpression();
  }

  function showError(message, tag) {
    hasError = true;
    currentInput = message;
    tokens = [];
    resetOnNextDigit = true;
    justEvaluated = false;
    setStatus(tag || 'Erro');
    updateDisplay();
  }

  function clearErrorIfNeeded() {
    if (hasError) {
      hasError = false;
      currentInput = '0';
      tokens = [];
      exprEl.textContent = '';
      resetOnNextDigit = false;
      justEvaluated = false;
      setStatus('Pronta');
    }
  }

  /* Avaliador aritmetico seguro (Shunting-Yard) respeitando precedencia sem eval */
  function safeEvaluateTokens(exprTokens) {
    var precedence = { '+': 1, '-': 1, '×': 2, '÷': 2, '%': 2 };
    var output = [];
    var ops = [];

    for (var i = 0; i < exprTokens.length; i++) {
      var token = exprTokens[i];
      if (typeof token === 'number') {
        output.push(token);
      } else if (precedence[token]) {
        while (ops.length > 0) {
          var top = ops[ops.length - 1];
          if (precedence[top] >= precedence[token]) {
            output.push(ops.pop());
          } else {
            break;
          }
        }
        ops.push(token);
      }
    }

    while (ops.length > 0) {
      output.push(ops.pop());
    }

    var stack = [];
    for (var j = 0; j < output.length; j++) {
      var item = output[j];
      if (typeof item === 'number') {
        stack.push(item);
      } else {
        if (stack.length < 2) {
          return { ok: false, error: 'Expressao incompleta' };
        }
        var b = stack.pop();
        var a = stack.pop();
        var val = 0;
        if (item === '+') {
          val = a + b;
        } else if (item === '-') {
          val = a - b;
        } else if (item === '×') {
          val = a * b;
        } else if (item === '÷') {
          if (b === 0) {
            return { ok: false, error: 'Erro: divisao por zero' };
          }
          val = a / b;
        } else if (item === '%') {
          if (b === 0) {
            return { ok: false, error: 'Erro: divisao por zero' };
          }
          val = a % b;
        }
        if (!Number.isFinite(val)) {
          return { ok: false, error: 'Erro matematico' };
        }
        stack.push(val);
      }
    }

    if (stack.length !== 1) {
      return { ok: false, error: 'Expressao invalida' };
    }
    return { ok: true, value: stack[0] };
  }

  function renderHistory() {
    historyListEl.innerHTML = '';
    if (historyItems.length === 0) {
      var emptySpan = document.createElement('span');
      emptySpan.className = 'history-empty';
      emptySpan.textContent = 'Nenhum calculo registrado ainda.';
      historyListEl.appendChild(emptySpan);
      return;
    }

    for (var i = 0; i < historyItems.length; i++) {
      (function (item) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'history-item';
        btn.textContent = item.expr + ' = ' + item.res;
        btn.addEventListener('click', function () {
          clearErrorIfNeeded();
          tokens = [];
          exprEl.textContent = item.expr + ' =';
          currentInput = item.res;
          justEvaluated = true;
          resetOnNextDigit = true;
          setStatus('Do historico');
          updateDisplay();
        });
        historyListEl.appendChild(btn);
      })(historyItems[i]);
    }
  }

  function appendDigit(digit) {
    clearErrorIfNeeded();
    if (justEvaluated) {
      tokens = [];
      exprEl.textContent = '';
      justEvaluated = false;
    }
    if (resetOnNextDigit || currentInput === '0') {
      currentInput = digit;
      resetOnNextDigit = false;
    } else if (currentInput.length < 18) {
      currentInput += digit;
    }
    setStatus('Digitando');
    updateDisplay();
  }

  function appendDecimal() {
    clearErrorIfNeeded();
    if (justEvaluated) {
      tokens = [];
      exprEl.textContent = '';
      justEvaluated = false;
    }
    if (resetOnNextDigit) {
      currentInput = '0,';
      resetOnNextDigit = false;
    } else if (currentInput.indexOf(',') === -1) {
      currentInput += ',';
    }
    updateDisplay();
  }

  function appendQuickMultiplier(multStr) {
    clearErrorIfNeeded();
    if (justEvaluated) {
      tokens = [];
      exprEl.textContent = '';
      justEvaluated = false;
    }
    var multNum = Number(multStr);
    if (resetOnNextDigit || currentInput === '0') {
      currentInput = String(multNum);
      resetOnNextDigit = false;
    } else {
      var val = parseDisplayNumber(currentInput);
      var scaled = val * multNum;
      var formatted = formatNumberDisplay(scaled);
      if (formatted === null) {
        showError('Erro de estouro', 'Erro');
        return;
      }
      currentInput = formatted;
    }
    setStatus('Atalho x' + multNum);
    updateDisplay();
  }

  function pushOperator(op) {
    clearErrorIfNeeded();
    justEvaluated = false;

    if (resetOnNextDigit) {
      if (tokens.length >= 2) {
        tokens[tokens.length - 1] = op;
        setStatus('Operador ' + op);
        updateDisplay();
        return;
      }
    }

    var currentNum = parseDisplayNumber(currentInput);
    if (!Number.isFinite(currentNum)) {
      showError('Numero invalido', 'Erro');
      return;
    }
    tokens.push(currentNum);
    tokens.push(op);
    resetOnNextDigit = true;
    setStatus('Operador ' + op);
    updateDisplay();
  }

  function calculateEqual() {
    if (hasError) {
      return;
    }
    if (tokens.length === 0) {
      return;
    }
    var finalTokens = tokens.slice();
    var rhs = parseDisplayNumber(currentInput);
    if (!Number.isFinite(rhs)) {
      showError('Numero invalido', 'Erro');
      return;
    }
    finalTokens.push(rhs);

    var partsText = [];
    for (var i = 0; i < finalTokens.length; i++) {
      partsText.push(typeof finalTokens[i] === 'number' ? formatNumberDisplay(finalTokens[i]) : finalTokens[i]);
    }
    var fullExpr = partsText.join(' ');

    var evalResult = safeEvaluateTokens(finalTokens);
    if (!evalResult.ok) {
      showError(evalResult.error, 'Erro');
      return;
    }

    var formattedRes = formatNumberDisplay(evalResult.value);
    if (formattedRes === null) {
      showError('Erro matematico', 'Erro');
      return;
    }

    tokens = [];
    exprEl.textContent = fullExpr + ' =';
    currentInput = formattedRes;
    resetOnNextDigit = true;
    justEvaluated = true;
    historyItems.unshift({ expr: fullExpr, res: formattedRes });
    if (historyItems.length > 10) {
      historyItems.pop();
    }
    renderHistory();
    setStatus('Calculado');
    updateDisplay();
  }

  function applyUnary(action) {
    clearErrorIfNeeded();
    var val = parseDisplayNumber(currentInput);
    if (!Number.isFinite(val)) {
      showError('Numero invalido', 'Erro');
      return;
    }
    var outVal = val;
    var label = '';

    if (action === 'sign') {
      outVal = val === 0 ? 0 : -val;
      label = 'Sinal invertido';
    } else if (action === 'inv') {
      if (val === 0) {
        showError('Erro: divisao por zero', 'Erro');
        return;
      }
      outVal = 1 / val;
      exprEl.textContent = '1 / (' + formatNumberDisplay(val) + ')';
      label = 'Inverso 1/x';
    } else if (action === 'sq') {
      outVal = val * val;
      exprEl.textContent = 'sqr(' + formatNumberDisplay(val) + ')';
      label = 'Quadrado';
    } else if (action === 'sqrt') {
      if (val < 0) {
        showError('Erro: raiz negativa', 'Erro');
        return;
      }
      outVal = Math.sqrt(val);
      exprEl.textContent = 'sqrt(' + formatNumberDisplay(val) + ')';
      label = 'Raiz quadrada';
    }

    var formatted = formatNumberDisplay(outVal);
    if (formatted === null) {
      showError('Erro matematico', 'Erro');
      return;
    }
    currentInput = formatted;
    if (action !== 'sign') {
      resetOnNextDigit = true;
    }
    setStatus(label);
    updateDisplay();
  }

  function clearEntry() {
    clearErrorIfNeeded();
    currentInput = '0';
    resetOnNextDigit = false;
    setStatus('Entrada limpa');
    updateDisplay();
  }

  function clearAll() {
    hasError = false;
    currentInput = '0';
    tokens = [];
    exprEl.textContent = '';
    resetOnNextDigit = false;
    justEvaluated = false;
    setStatus('Pronta');
    updateDisplay();
  }

  function backspace() {
    if (hasError) {
      clearAll();
      return;
    }
    if (resetOnNextDigit) {
      return;
    }
    var isNegSingle = false;
    if (currentInput.length === 2) {
      if (currentInput.charAt(0) === '-') {
        isNegSingle = true;
      }
    }
    if (currentInput.length <= 1 || isNegSingle) {
      currentInput = '0';
    } else {
      currentInput = currentInput.slice(0, -1);
    }
    updateDisplay();
  }

  function handlePercent() {
    clearErrorIfNeeded();
    if (tokens.length >= 2) {
      var prev = tokens[tokens.length - 2];
      var lastOp = tokens[tokens.length - 1];
      var curr = parseDisplayNumber(currentInput);
      if (typeof prev === 'number') {
        if (lastOp === '+' || lastOp === '-') {
          currentInput = formatNumberDisplay((prev * curr) / 100) || '0';
          setStatus('Percentual');
          updateDisplay();
          return;
        }
        if (lastOp === '×' || lastOp === '÷') {
          currentInput = formatNumberDisplay(curr / 100) || '0';
          setStatus('Percentual');
          updateDisplay();
          return;
        }
      }
    }
    pushOperator('%');
  }

  function handleMemory(action) {
    if (action === 'm-toggle') {
      var isHidden = historyDrawer.hidden;
      historyDrawer.hidden = !isHidden;
      btnToggleHistory.classList.toggle('is-active', isHidden);
      btnToggleHistory.setAttribute('aria-expanded', String(isHidden));
      return;
    }

    clearErrorIfNeeded();
    var val = parseDisplayNumber(currentInput);
    if (!Number.isFinite(val)) {
      return;
    }

    if (action === 'mc') {
      memoryValue = null;
      setStatus('Memoria limpa');
    } else if (action === 'mr') {
      if (memoryValue === null) {
        setStatus('Memoria vazia');
        return;
      }
      currentInput = formatNumberDisplay(memoryValue) || '0';
      resetOnNextDigit = true;
      setStatus('Memoria recuperada');
    } else if (action === 'ms') {
      memoryValue = val;
      resetOnNextDigit = true;
      setStatus('Salvo na memoria');
    } else if (action === 'm-plus') {
      memoryValue = (memoryValue === null ? 0 : memoryValue) + val;
      resetOnNextDigit = true;
      setStatus('Somado na memoria');
    } else if (action === 'm-minus') {
      memoryValue = (memoryValue === null ? 0 : memoryValue) - val;
      resetOnNextDigit = true;
      setStatus('Subtraido da memoria');
    }
    updateDisplay();
  }

  for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener('click', function () {
      var digit = this.getAttribute('data-digit');
      var op = this.getAttribute('data-op');
      var action = this.getAttribute('data-action');
      var quick = this.getAttribute('data-quick');

      if (digit !== null) {
        appendDigit(digit);
      } else if (op !== null) {
        pushOperator(op);
      } else if (quick !== null) {
        appendQuickMultiplier(quick);
      } else if (action === 'decimal') {
        appendDecimal();
      } else if (action === 'equal') {
        calculateEqual();
      } else if (action === 'ce') {
        clearEntry();
      } else if (action === 'clear') {
        clearAll();
      } else if (action === 'backspace') {
        backspace();
      } else if (action === 'percent') {
        handlePercent();
      } else if (action === 'sign' || action === 'inv' || action === 'sq' || action === 'sqrt') {
        applyUnary(action);
      } else if (action) {
        handleMemory(action);
      }
    });
  }

  btnClearHistory.addEventListener('click', function () {
    historyItems = [];
    renderHistory();
    setStatus('Historico limpo');
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.key >= '0') {
      if (ev.key <= '9') {
        ev.preventDefault();
        appendDigit(ev.key);
        return;
      }
    }
    if (ev.key === ',' || ev.key === '.') {
      ev.preventDefault();
      appendDecimal();
    } else if (ev.key === '+') {
      ev.preventDefault();
      pushOperator('+');
    } else if (ev.key === '-') {
      ev.preventDefault();
      pushOperator('-');
    } else if (ev.key === '*') {
      ev.preventDefault();
      pushOperator('×');
    } else if (ev.key === '/') {
      ev.preventDefault();
      pushOperator('÷');
    } else if (ev.key === '%') {
      ev.preventDefault();
      handlePercent();
    } else if (ev.key === 'Enter' || ev.key === '=') {
      ev.preventDefault();
      calculateEqual();
    } else if (ev.key === 'Backspace') {
      ev.preventDefault();
      backspace();
    } else if (ev.key === 'Escape' || ev.key === 'Delete') {
      ev.preventDefault();
      clearAll();
    }
  });

  renderHistory();
  updateDisplay();
});
