function sum(num1) {
  return function (num2) {
    return num1 + num2;
  };
}

const summary = sum(10);

console.log(summary(15));
