const API = "/api/v1/employees";

const form = document.getElementById("employeeForm");
const employeeTable = document.getElementById("employeeTable");
const reportTable = document.getElementById("reportTable");

const empNo = document.getElementById("empNo");
const empName = document.getElementById("empName");
const doj = document.getElementById("doj");
const gender = document.getElementById("gender");
const bsalary = document.getElementById("bsalary");

const alertBox = document.getElementById("alertBox");

function showAlert(message, type = "success") {
    alertBox.className = `alert alert-${type}`;
    alertBox.textContent = message;

    window.scrollTo({ top: 0, behavior: "smooth" });

    setTimeout(() => {
        alertBox.classList.add("d-none");
    }, 3500);
}

async function apiRequest(url, options = {}) {
    const response = await fetch(url, options);

    if (!response.ok) {
        let message = `Request failed (${response.status})`;

        try {
            const data = await response.json();
            message = data.message || data.error || message;
        } catch (_) {
            // Keep the HTTP status message.
        }

        throw new Error(message);
    }

    if (response.status === 204) {
        return null;
    }

    return response.json();
}

function formatSalary(value) {
    return Number(value).toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2
    });
}

function makeCell(text) {
    const td = document.createElement("td");
    td.textContent = text ?? "";
    return td;
}

function makeButton(text, className, onClick) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = className;
    button.textContent = text;
    button.addEventListener("click", onClick);
    return button;
}

async function loadEmployees() {
    try {
        const employees = await apiRequest(API);
        displayEmployees(employees);
    } catch (error) {
        employeeTable.innerHTML = "";
        const row = employeeTable.insertRow();
        const cell = row.insertCell();
        cell.colSpan = 6;
        cell.className = "text-center text-danger";
        cell.textContent = error.message;
        showAlert(error.message, "danger");
    }
}

function displayEmployees(employees) {
    employeeTable.innerHTML = "";

    document.getElementById("recordCount").textContent =
        `${employees.length} Records`;

    if (!employees.length) {
        const row = employeeTable.insertRow();
        const cell = row.insertCell();
        cell.colSpan = 6;
        cell.className = "text-center";
        cell.textContent = "No employees found.";
        return;
    }

    employees.forEach(employee => {
        const row = employeeTable.insertRow();

        row.appendChild(makeCell(employee.empNo));
        row.appendChild(makeCell(employee.empName));
        row.appendChild(makeCell(employee.doj));
        row.appendChild(makeCell(employee.gender));
        row.appendChild(makeCell(formatSalary(employee.bsalary)));

        const actionCell = row.insertCell();
        actionCell.className = "action-buttons";

        actionCell.appendChild(
            makeButton("Edit", "btn btn-sm btn-warning",
                () => editEmployee(employee))
        );

        actionCell.appendChild(
            makeButton("Delete", "btn btn-sm btn-danger",
                () => deleteEmployee(employee.empNo))
        );
    });
}

form.addEventListener("submit", async event => {
    event.preventDefault();

    const employee = {
        empName: empName.value.trim(),
        doj: doj.value,
        gender: gender.value,
        bsalary: Number(bsalary.value)
    };

    if (!employee.empName || !employee.doj ||
        !employee.gender || employee.bsalary <= 0) {
        showAlert("Please enter valid employee details.", "danger");
        return;
    }

    if (employee.doj > new Date().toISOString().slice(0, 10)) {
        showAlert("Date of joining cannot be in the future.", "danger");
        return;
    }

    try {
        if (empNo.value) {
            await apiRequest(`${API}/${empNo.value}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(employee)
            });

            showAlert("Employee updated successfully!");
        } else {
            await apiRequest(API, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(employee)
            });

            showAlert("Employee added successfully!");
        }

        clearForm();
        await loadEmployees();

    } catch (error) {
        showAlert(error.message, "danger");
    }
});

function editEmployee(employee) {
    empNo.value = employee.empNo;
    empName.value = employee.empName;
    doj.value = employee.doj;
    gender.value = employee.gender;
    bsalary.value = employee.bsalary;

    document.getElementById("formHeading").textContent = "Update Employee";
    document.getElementById("saveBtn").textContent = "Update Employee";

    document.getElementById("employeeSection").scrollIntoView({
        behavior: "smooth"
    });
}

async function deleteEmployee(id) {
    if (!confirm("Are you sure you want to delete this employee?")) {
        return;
    }

    try {
        await apiRequest(`${API}/${id}`, { method: "DELETE" });
        showAlert("Employee deleted successfully!");
        await loadEmployees();
    } catch (error) {
        showAlert(error.message, "danger");
    }
}

function clearForm() {
    form.reset();
    empNo.value = "";

    document.getElementById("formHeading").textContent = "Add New Employee";
    document.getElementById("saveBtn").textContent = "Add Employee";
}

document.getElementById("clearBtn").addEventListener("click", clearForm);

function displayReports(employees) {
    reportTable.innerHTML = "";

    if (!employees.length) {
        const row = reportTable.insertRow();
        const cell = row.insertCell();
        cell.colSpan = 5;
        cell.className = "text-center";
        cell.textContent = "No matching employees found.";
        return;
    }

    employees.forEach(employee => {
        const row = reportTable.insertRow();

        row.appendChild(makeCell(employee.empNo));
        row.appendChild(makeCell(employee.empName));
        row.appendChild(makeCell(employee.doj));
        row.appendChild(makeCell(employee.gender));
        row.appendChild(makeCell(formatSalary(employee.bsalary)));
    });
}

async function runReport(url) {
    try {
        const employees = await apiRequest(url);
        displayReports(employees);

        document.getElementById("reportsSection").scrollIntoView({
            behavior: "smooth"
        });

    } catch (error) {
        showAlert(error.message, "danger");
    }
}

document.getElementById("prefixBtn").addEventListener("click", () => {
    const letter = document.getElementById("prefix").value.trim();

    if (!letter) {
        showAlert("Please enter a name prefix.", "warning");
        return;
    }

    const params = new URLSearchParams({ letter });
    runReport(`${API}/reports/prefix?${params}`);
});

document.getElementById("experienceBtn").addEventListener("click", () => {
    const years = document.getElementById("years").value;

    if (years === "" || Number(years) < 0) {
        showAlert("Please enter valid experience years.", "warning");
        return;
    }

    const params = new URLSearchParams({ years });
    runReport(`${API}/reports/experience?${params}`);
});

document.getElementById("salaryBtn").addEventListener("click", () => {
    const minSalary = document.getElementById("minSalary").value;

    if (minSalary === "" || Number(minSalary) <= 0) {
        showAlert("Please enter a valid minimum salary.", "warning");
        return;
    }

    const params = new URLSearchParams({ minSalary });
    runReport(`${API}/reports/salary?${params}`);
});

document.getElementById("showAllBtn").addEventListener("click", async () => {
    try {
        const employees = await apiRequest(API);
        displayReports(employees);
    } catch (error) {
        showAlert(error.message, "danger");
    }
});

loadEmployees();