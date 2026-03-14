let num = 1;

for (let i = 1; i <= 5; i++) {     // rows
  let row = "";

  for (let j = 1; j <= i; j++) {   // numbers in each row
    row += num + " ";
    num++;
  }

  console.log(row.trim());
}