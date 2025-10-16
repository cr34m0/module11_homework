const array = [0, 1, 2, 3, 4, null, 5, "asdas", 2, 4, undefined, 14, 52, 0, 1, 0];

function countEven(array) {
  //читаемо и легко
  const filtered = array.filter((item) => typeof item === "number");
  const even = filtered.filter((item) => item % 2 === 0 && item !== 0);
  const odd = filtered.filter((item) => item % 2 !== 0);
  const nulls = filtered.filter((item) => item === 0);

  console.log("Количество четных:", even.length, "-", even);
  console.log("Количество нечетных:", odd.length, "-", odd);
  console.log("Количество нулей:", nulls.length, "-", nulls);
}

countEven(array);
