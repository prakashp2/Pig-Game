const amountInput = document.getElementById('amount');
const fromCurrency = document.getElementById('fromCurrency');
const toCurrency = document.getElementById('toCurrency');
const convertBtn = document.getElementById('convertBtn');
const resultText = document.getElementById('result');

// Load saved values
amountInput.value = localStorage.getItem('lastAmount') || '';
fromCurrency.value = localStorage.getItem('lastFrom') || 'INR';
toCurrency.value = localStorage.getItem('lastTo') || 'USD';

convertBtn.addEventListener('click', async () => {
  const amount = parseFloat(amountInput.value);
  const from = fromCurrency.value;
  const to = toCurrency.value;

  if (isNaN(amount) || amount <= 0) {
    resultText.textContent = 'Please enter a valid amount.';
    return;
  }

  // Save to localStorage
  localStorage.setItem('lastAmount', amount);
  localStorage.setItem('lastFrom', from);
  localStorage.setItem('lastTo', to);

  try {
    const res = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);
    if (!res.ok) throw new Error('Failed to fetch exchange rates');

    const data = await res.json();
    const rate = data.rates[to];
    const converted = (amount * rate).toFixed(2);

    resultText.textContent = `${amount} ${from} = ${converted} ${to}`;
  } catch (err) {
    resultText.textContent = 'Error fetching exchange rate.';
    console.error(err);
  }
});
