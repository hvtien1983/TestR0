const form = document.getElementById('sum-form');
const result = document.getElementById('result');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const first = Number(document.getElementById('first-number').value);
  const second = Number(document.getElementById('second-number').value);
  result.textContent = `Kết quả: ${first + second}`;
});
