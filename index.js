function isPrime(num) {
  if (typeof num !== 'number' || !Number.isInteger(num) || num < 2) return false;
  if (num === 2) return true;
  if (num % 2 === 0) return false;
  const limit = Math.floor(Math.sqrt(num));
  for (let i = 3; i <= limit; i += 2) {
    if (num % i === 0) return false;
  }
  return true;
}
function evenodd(num) {
  if (typeof num !== 'number' || !Number.isInteger(num)) return false;
  return num % 2 === 0;
}
if (require.main === module) {
  const testNums = [1,2,3,4,16,17,19,20,23,24];
  console.log('num | isPrime | even');
  testNums.forEach(n => {
    console.log(${n}  | ${isPrime(n)}      | ${evenodd(n)});
  });
}
module.exports = { isPrime, evenodd };
