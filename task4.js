//другого не придумал, если есть решение элегантнее, расскажите, пожалуйста))
function printNumbers(num1, num2) {
  let i = num1;
  const intervalId = setInterval(() => {
    if (i <= num2) {
      console.log(i++);
    } else {
      clearInterval(intervalId);
    }
  }, 1000);
}

printNumbers(5, 15);

// случайно сначала решил через рекурсию
// function printNumbers(num1, num2) {
//   console.log(num1);
//   if (num1 !== num2) return setTimeout(printNumbers, 1000, num1 + 1, num2);
// }

// printNumbers(1, 15);
