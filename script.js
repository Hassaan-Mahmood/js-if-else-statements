function getNumber(id) {
  const value = document.getElementById(id).value;
  return value === "" ? NaN : Number(value);
}
function show(id, message, isError) {
  const output = document.getElementById(id);
  output.classList.toggle('error', Boolean(isError));
  output.innerHTML = message;
  console.log(output.textContent);
}

// Positive, negative, or zero
document.getElementById('sign-btn').addEventListener('click', () => {
  const num = getNumber('sign-num');
  if (isNaN(num)) { show('sign-output', 'Please enter a number.', true); return; }
  if (num > 0) show('sign-output', num + ' is a <strong>positive</strong> number.');
  else if (num < 0) show('sign-output', num + ' is a <strong>negative</strong> number.');
  else show('sign-output', 'The number is <strong>zero</strong>.');
});

// Even or odd
document.getElementById('even-btn').addEventListener('click', () => {
  const num = getNumber('even-num');
  if (isNaN(num) || !Number.isInteger(num)) { show('even-output', 'Please enter a whole number.', true); return; }
  if (num % 2 === 0) show('even-output', num + ' is an <strong>even</strong> number.');
  else show('even-output', num + ' is an <strong>odd</strong> number.');
});

// Grade from marks
function getGrade(marks) {
  if (marks >= 90) return 'A';
  else if (marks >= 80) return 'B';
  else if (marks >= 70) return 'C';
  else if (marks >= 60) return 'D';
  else return 'F';
}
document.getElementById('grade-btn').addEventListener('click', () => {
  const marks = getNumber('grade-marks');
  if (isNaN(marks) || marks < 0 || marks > 100) { show('grade-output', 'Marks must be between 0 and 100.', true); return; }
  show('grade-output', 'Marks: ' + marks + ' &rarr; Grade: <strong>' + getGrade(marks) + '</strong>');
});

// Voting eligibility
document.getElementById('vote-btn').addEventListener('click', () => {
  const age = getNumber('vote-age');
  if (isNaN(age) || age < 0) { show('vote-output', 'Please enter a valid age.', true); return; }
  if (age >= 18) show('vote-output', 'Age ' + age + ': you are <strong>eligible to vote</strong>.');
  else show('vote-output', 'Age ' + age + ': you are <strong>not eligible to vote</strong> yet. Wait ' + (18 - age) + ' more year(s).');
});

// Largest of three numbers
document.getElementById('big-btn').addEventListener('click', () => {
  const a = getNumber('big1'), b = getNumber('big2'), c = getNumber('big3');
  if ([a,b,c].some(isNaN)) { show('big-output', 'Please enter all three numbers.', true); return; }
  let largest;
  if (a >= b && a >= c) largest = a;
  else if (b >= a && b >= c) largest = b;
  else largest = c;
  show('big-output', 'The largest number is <strong>' + largest + '</strong>.');
});

// Leap year check
function isLeapYear(year) {
  if (year % 400 === 0) return true;
  else if (year % 100 === 0) return false;
  else if (year % 4 === 0) return true;
  else return false;
}
document.getElementById('leap-btn').addEventListener('click', () => {
  const year = getNumber('leap-year');
  if (isNaN(year) || !Number.isInteger(year) || year <= 0) { show('leap-output', 'Please enter a valid year.', true); return; }
  if (isLeapYear(year)) show('leap-output', year + ' is a <strong>leap year</strong> (366 days).');
  else show('leap-output', year + ' is <strong>not a leap year</strong> (365 days).');
});

// Simple login check with fixed username and password
document.getElementById('login-btn').addEventListener('click', () => {
  const username = document.getElementById('login-user').value.trim();
  const password = document.getElementById('login-pass').value;
  if (username === 'hassaan' && password === '12345') {
    show('login-output', 'Login successful. Welcome, <strong>' + username + '</strong>!');
  } else if (username === '' || password === '') {
    show('login-output', 'Please enter both username and password.', true);
  } else {
    show('login-output', 'Invalid username or password. Please try again.', true);
  }
});
