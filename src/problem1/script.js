function isValidNonNegativeInteger(n) {
  return typeof n === 'number' && Number.isInteger(n) && n >= 0;
}

// for loop
var sum_to_n_a = function (n) {
  if (!isValidNonNegativeInteger(n)) return 0;
  let total = 0;
  for (let i = 1; i <= n; i++) {
    total += i;
  }
  return total;
};

// arithmetic progression
var sum_to_n_b = function (n) {
  if (!isValidNonNegativeInteger(n)) return 0;
  const total = (n * (n + 1)) / 2;
  return total;
};

// recursive function
var sum_to_n_c = function (n) {
  if (!isValidNonNegativeInteger(n)) return 0;
  if (n === 0) return 0;
  return n + sum_to_n_c(n - 1);
};
