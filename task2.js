function isPrime(num) {
  if (num === 0 || num === 1) return `${num} не является простым или составным`;

  const array = [...Array(num).keys()];

  for (let i = 2; i <= array.length - 1; ++i) {
    if (num % i === 0) {
      return `${num} - составное`;
    }
  }

  return `${num} - простое`;
}

[...Array(100).keys()].forEach((item) => {
  console.log(isPrime(item));
});
