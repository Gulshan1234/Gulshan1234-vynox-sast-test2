const child_process = require('child_process');
const mysql = require('mysql');

// 1. Dynamic Code Execution (FIXED: Using safe JSON.parse instead of eval)
function runUserCode(userInput) {
  return JSON.parse(userInput);
}

// 2. Command Injection (CWE-78) - Left vulnerable
function pingHost(host) {
  child_process.exec('ping -c 1 ' + host, (err, stdout) => {
    console.log(stdout);
  });
}

// 3. SQL Injection (CWE-89) - Left as is
function getUser(db, userId) {
  const query = 'SELECT * FROM users WHERE id = ' + userId;
  db.query(query);
}

// 4. Test Secret (CWE-798) - Left vulnerable
const AWS_TEST_KEY = "AKIAIOSFODNN7EXAMPLE";
