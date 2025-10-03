let student = {}

function saveProfile() {
  try {
    let name = document.getElementById("name").value
    let birthYear = document.getElementById("birthYear").value
    let city = document.getElementById("city").value
    if (!name || !birthYear || !city) throw "All fields are required"
    student = { name, birthYear: Number(birthYear), city }
    document.getElementById("profileOutput").innerText = `Profile Saved: ${name}, ${city}`
  } catch (error) {
    alert("Error: " + error)
  }
}

function checkAge() {
  if (!student.birthYear) return alert("Enter profile first!")
  let currentYear = new Date().getFullYear()
  let age = currentYear - student.birthYear
  let eligible = age >= 18 ? "Eligible (18+)" : "Not Eligible"
  document.getElementById("ageOutput").innerText = `Age: ${age}-${eligible}`
}

function showGreeting() {
  let hour = new Date().getHours()
  let greet = hour < 12 ? "Good Morning" : hour < 18 ? "Good Afternoon" : "Good Evening"
  document.getElementById("greetingOutput").innerText = `${greet}, ${student.name || "Student"}!`
}

function calculate(op) {
  try {
    let n1 = parseFloat(document.getElementById("num1").value)
    let n2 = parseFloat(document.getElementById("num2").value)
    if (isNaN(n1) || isNaN(n2)) throw "Enter valid numbers"
    let result
    switch(op) {
      case '+': result = n1 + n2; break
      case '-': result = n1 - n2; break
      case '*': result = n1 * n2; break
      case '/': result = n2 !== 0 ? n1 / n2 : "Cannot divide by zero"; break
    }
    document.getElementById("calcOutput").innerText = `Result: ${result}`
  } catch (error) {
    alert("Error: " + error)
  }
}

function showQuote() {
  let quotes = [
    "Believe in yourself!",
    "Success is no accident.",
    "Keep pushing forward.",
    "Dream it. Do it.",
    "Hard work pays off."
  ]
  let random = quotes[Math.floor(Math.random() * quotes.length)]
  document.getElementById("quoteOutput").innerText = random
}

function showJSON() {
  if (!student.name) return alert("Enter profile first!")
  document.getElementById("jsonOutput").innerText = JSON.stringify(student, null, 2)
}

function logout()
{
  location.reload();
}