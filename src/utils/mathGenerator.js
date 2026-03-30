// export const generateQuestion = () => {
//   const types = ["easy", "medium", "hard"];
//   const type = types[Math.floor(Math.random() * types.length)];

//   let question, answer;

//   if (type === "easy") {
//     let a = rand(10, 50);
//     let b = rand(10, 50);
//     question = `${a} + ${b}`;
//     answer = a + b;
//   }

//   else if (type === "medium") {
//     let a = rand(5, 20);
//     let b = rand(5, 20);
//     question = `${a} × ${b}`;
//     answer = a * b;
//   }

//   else {
//     let a = rand(10, 30);
//     let b = rand(1, 10);
//     question = `${a}² + ${b}`;
//     answer = a * a + b;
//   }

//   return { question, answer };
// };

// const rand = (min, max) =>
//   Math.floor(Math.random() * (max - min + 1)) + min;
export const generateQuestion = () => {
  const levels = ["easy", "medium", "hard"];
  const level = levels[Math.floor(Math.random() * levels.length)];

  let question, answer;

  // 🟢 EASY → basic operations
  if (level === "easy") {
    let a = rand(10, 50);
    let b = rand(10, 50);

    const ops = ["+", "-"];
    const op = ops[Math.floor(Math.random() * ops.length)];

    if (op === "+") {
      question = `${a} + ${b}`;
      answer = a + b;
    } else {
      question = `${a} - ${b}`;
      answer = a - b;
    }
  }

  // 🟡 MEDIUM → multiplication / division
  else if (level === "medium") {
    let a = rand(5, 20);
    let b = rand(2, 10);

    const ops = ["×", "÷"];
    const op = ops[Math.floor(Math.random() * ops.length)];

    if (op === "×") {
      question = `${a} × ${b}`;
      answer = a * b;
    } else {
      // ensure clean division
      let result = a * b;
      question = `${result} ÷ ${b}`;
      answer = a;
    }
  }

  // 🔴 HARD → powers + mixed operations
  else {
    const type = rand(1, 3);

    if (type === 1) {
      let a = rand(5, 15);
      let b = rand(1, 10);
      question = `${a}² + ${b}`;
      answer = a * a + b;
    }

    else if (type === 2) {
      let a = rand(5, 15);
      let b = rand(2, 10);
      let c = rand(1, 10);
      question = `${a} × ${b} + ${c}`;
      answer = a * b + c;
    }

    else {
      let a = rand(10, 30);
      let b = rand(2, 10);
      let c = rand(1, 5);
      question = `${a} - ${b}² + ${c}`;
      answer = a - (b * b) + c;
    }
  }

  return { question, answer, level };
};

const rand = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;