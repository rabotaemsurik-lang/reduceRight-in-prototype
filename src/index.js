function MyArray(...args) {
  for (let i = 0; i < args.length; i++) {
    this[i] = args[i];
  }
  this.length = args.length;
}

MyArray.prototype.myReduceRight = function(callback, initialValue) {
  let accumulator;
  let startIndex;
  if (arguments.length >= 2) {
    accumulator = initialValue;
    startIndex = this.length - 1;
  } else {
    if (this.length === 0) {
      throw new TypeError('пустий масив без initial value');
    }
    accumulator = this[this.length - 1];
    startIndex = this.length - 2;
  }
  for (let i = startIndex; i >= 0; i--) {
    accumulator = callback(accumulator, this[i], i, this);
  }

  return accumulator;
};
const arrArr = new MyArray(
  [1, 2],
  [3, 4],
  [5, 6]
);
const result = arrArr.myReduceRight((acc, curr) => {
  return acc.concat(curr);
}, []);

console.log(result); 