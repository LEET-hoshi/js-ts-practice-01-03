/*

- **а)** `A, D, C, B`. `C` — микрозадача, `B` — макрозадача.
- **б)** `3, 1, 4, 2`. `f()` синхронно печатает `1`; всё после `await` становится микрозадачей.
- **в)** `t1, t2, p, t3`. Микрозадача `p`, созданная внутри `t2`, выполняется сразу после `t2`, до следующего таймера.
- **г)** `executor, after, then`. Исполнитель промиса запускается сразу, а `then` — микрозадача.

*/
function example1() {
// а)
console.log("A");
setTimeout(() => console.log("B"));
Promise.resolve().then(() => console.log("C"));
console.log("D");

}

function example2() {
// б)
async function f() {
  console.log(1);
  await null;
  console.log(2);
}
console.log(3);
f();
console.log(4);

}

function example3() {
// в)
setTimeout(() => console.log("t1"), 0);
setTimeout(() => {
  console.log("t2");
  Promise.resolve().then(() => console.log("p"));
}, 0);
setTimeout(() => console.log("t3"), 0);

}

function example4() {
// г)
new Promise((resolve) => {
  console.log("executor");
  resolve();
}).then(() => console.log("then"));
console.log("after");
}

export { example1, example2, example3, example4 };
