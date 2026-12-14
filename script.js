let employees = JSON.parse(
    localStorage.getItem("employees")
) || [];

const form = document.getElementById("employeeForm");

function saveData() {
    localStorage.setItem("employees", JSON.stringify(employees));
}

function displayEmployees(list = employees) {
    const table = document.getElementById("employeeList");
    table.innerHTML = "";

    list.forEach((emp) => {
        const index = employees.indexOf(emp);
        const row = document.createElement("tr");

        [emp.name, emp.email, emp.department, "₹" + emp.salary]
            .forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

        const actions = document.createElement("td");

        const edit = document.createElement("button");
        edit.textContent = "Edit";
        edit.className = "edit";
        edit.onclick = () => editEmployee(index);

        const del = document.createElement("button");
        del.textContent = "Delete";
        del.className = "delete";
        del.onclick = () => deleteEmployee(index);

        actions.append(edit, del);
        row.appendChild(actions);
        table.appendChild(row);
    });

    document.getElementById("count").textContent =
        "Total Employees: " + employees.length;
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const index = document.getElementById("editIndex").value;

    const employee = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        department: document.getElementById("department").value.trim(),
        salary: document.getElementById("salary").value
    };

    if (index === "") {
        employees.push(employee);
    } else {
        employees[Number(index)] = employee;
    }

    saveData();
    form.reset();
    document.getElementById("editIndex").value = "";
    document.getElementById("formTitle").textContent = "Add Employee";
    displayEmployees();
});

function editEmployee(index) {
    const emp = employees[index];

    document.getElementById("name").value = emp.name;
    document.getElementById("email").value = emp.email;
    document.getElementById("department").value = emp.department;
    document.getElementById("salary").value = emp.salary;
    document.getElementById("editIndex").value = index;
    document.getElementById("formTitle").textContent = "Edit Employee";
}

function deleteEmployee(index) {
    if (confirm("Are you sure you want to delete this employee?")) {
        employees.splice(index, 1);
        saveData();
        displayEmployees();
    }
}

document.getElementById("search").addEventListener("input", function() {
    const query = this.value.toLowerCase();

    const filtered = employees.filter(emp =>
        emp.name.toLowerCase().includes(query) ||
        emp.department.toLowerCase().includes(query)
    );

    displayEmployees(filtered);
});

displayEmployees();