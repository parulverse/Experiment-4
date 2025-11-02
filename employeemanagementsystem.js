<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Employee Management System</title>
<style>
  body { font-family: Arial, sans-serif; padding: 20px; }
  input, button { margin: 5px; padding: 5px; }
  table { border-collapse: collapse; width: 100%; margin-top: 20px; }
  th, td { border: 1px solid #000; padding: 8px; text-align: left; }
  th { background-color: #f2f2f2; }
</style>
</head>
<body>

<h2>Employee Management System</h2>

<div>
  <input type="text" id="empId" placeholder="Employee ID">
  <input type="text" id="empName" placeholder="Employee Name">
  <input type="text" id="empDept" placeholder="Department">
  <button onclick="addEmployee()">Add Employee</button>
  <button onclick="updateEmployee()">Update Employee</button>
</div>

<div>
  <input type="text" id="searchId" placeholder="Search by ID">
  <button onclick="searchEmployee()">Search</button>
  <button onclick="viewEmployees()">View All</button>
</div>

<table id="empTable">
  <thead>
    <tr>
      <th>ID</th>
      <th>Name</th>
      <th>Department</th>
      <th>Action</th>
    </tr>
  </thead>
  <tbody>
  </tbody>
</table>

<script>
// Pre-populated employees
let employees = [
  { id: "E001", name: "Kamal Kaur", dept: "HR" },
  { id: "E002", name: "Aman Singh", dept: "IT" },
  { id: "E003", name: "Neha Sharma", dept: "Finance" }
];

function addEmployee() {
  const id = document.getElementById("empId").value;
  const name = document.getElementById("empName").value;
  const dept = document.getElementById("empDept").value;

  if(!id || !name || !dept){
    alert("Please fill all fields");
    return;
  }

  if(employees.some(e => e.id === id)){
    alert("Employee ID already exists!");
    return;
  }

  employees.push({id, name, dept});
  alert("Employee added successfully!");
  clearInputs();
  viewEmployees();
}

function viewEmployees() {
  const tbody = document.getElementById("empTable").getElementsByTagName("tbody")[0];
  tbody.innerHTML = "";
  employees.forEach((emp) => {
    const row = tbody.insertRow();
    row.insertCell(0).innerText = emp.id;
    row.insertCell(1).innerText = emp.name;
    row.insertCell(2).innerText = emp.dept;
    const actionCell = row.insertCell(3);
    actionCell.innerHTML = <button onclick="deleteEmployee('${emp.id}')">Delete</button>;
  });
}

function searchEmployee() {
  const searchId = document.getElementById("searchId").value;
  const emp = employees.find(e => e.id === searchId);
  if(emp){
    alert(Found: ID=${emp.id}, Name=${emp.name}, Dept=${emp.dept});
  } else {
    alert("Employee not found");
  }
}

function updateEmployee() {
  const id = document.getElementById("empId").value;
  const name = document.getElementById("empName").value;
  const dept = document.getElementById("empDept").value;

  const empIndex = employees.findIndex(e => e.id === id);
  if(empIndex !== -1){
    employees[empIndex].name = name;
    employees[empIndex].dept = dept;
    alert("Employee updated!");
    clearInputs();
    viewEmployees();
  } else {
    alert("Employee not found");
  }
}

function deleteEmployee(id) {
  employees = employees.filter(e => e.id !== id);
  alert("Employee deleted!");
  viewEmployees();
}

function clearInputs(){
  document.getElementById("empId").value = "";
  document.getElementById("empName").value = "";
  document.getElementById("empDept").value = "";
  document.getElementById("searchId").value = "";
}

// Show employees on page load
viewEmployees();

</script>
</body>
</html>
