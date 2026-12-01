"use strict";

const API = "/api/v1/employees";

// ---------- DOM refs ----------
const $ = (id) => document.getElementById(id);
const deleteModal = new bootstrap.Modal($("deleteModal"));
let pendingDeleteId = null;

// ---------- helpers ----------
function escapeHtml(value) {
    const div = document.createElement("div");
    div.textContent = value ?? "";
    return div.innerHTML;
}

function showAlert(message, type = "success") {
    const box = $("alertBox");
    box.innerHTML =
        `<div class="alert alert-${type} alert-dismissible fade show" role="alert">
            ${escapeHtml(message)}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
         </div>`;
    if (type === "success") {
        setTimeout(() => { if (box.firstElementChild) box.innerHTML = ""; }, 4000);
    }
}

function formatMoney(value) {
    return Number(value).toFixed(2);
}

function todayIso() {
    const d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().split("T")[0];
}

/** Calls the API; handles 204 No Content and structured JSON errors. */
async function request(url, options = {}) {
    const response = await fetch(url, {
        headers: { "Content-Type": "application/json" },
        ...options
    });
    if (response.status === 204) return null;

    let data = null;
    const text = await response.text();
    if (text) {
        try { data = JSON.parse(text); } catch (e) { data = null; }
    }
    if (!response.ok) {
        const err = new Error((data && data.message) || `Request failed (${response.status})`);
        err.fieldErrors = (data && data.fieldErrors) || {};
        err.status = response.status;
        throw err;
    }
    return data;
}

// ---------- rendering ----------
function renderTable(employees, filterLabel) {
    const body = $("employeeBody");

    const badge = $("filterBadge");
    if (filterLabel) {
        badge.textContent = filterLabel;
        badge.classList.remove("d-none");
    } else {
        badge.classList.add("d-none");
    }

    if (employees.length === 0) {
        body.innerHTML = `<tr><td colspan="6" class="text-center text-muted py-4">No employees found.</td></tr>`;
        return;
    }

    body.innerHTML = employees.map((e) => `
        <tr>
            <td>${e.empNo}</td>
            <td>${escapeHtml(e.empName)}</td>
            <td>${escapeHtml(e.doj)}</td>
            <td><span class="badge text-bg-secondary">${escapeHtml(e.gender)}</span></td>
            <td>${formatMoney(e.bsalary)}</td>
            <td class="text-nowrap">
                <button class="btn btn-sm btn-edit" data-action="edit" data-id="${e.empNo}">Edit</button>
                <button class="btn btn-sm btn-danger" data-action="delete" data-id="${e.empNo}" data-name="${escapeHtml(e.empName)}">Delete</button>
            </td>
        </tr>`).join("");
}

// ---------- loading / reports ----------
async function loadAll() {
    try {
        renderTable(await request(API));
    } catch (err) {
        $("employeeBody").innerHTML = `<tr><td colspan="6" class="text-center text-danger py-4">Could not load employees.</td></tr>`;
        showAlert(err.message, "danger");
    }
}

async function runReport(path, params, label) {
    const query = new URLSearchParams(params).toString();
    try {
        renderTable(await request(`${API}/reports/${path}?${query}`), label);
    } catch (err) {
        showAlert(err.message, "danger");
    }
}

// ---------- form handling ----------
function clearValidation() {
    ["empName", "doj", "gender", "bsalary"].forEach((id) => $(id).classList.remove("is-invalid"));
}

function setInvalid(id, message) {
    $(id).classList.add("is-invalid");
    if (message) $(id + "Feedback").textContent = message;
}

/** Client-side validation mirroring the server rules. */
function validateForm() {
    clearValidation();
    let ok = true;

    if (!$("empName").value.trim()) { setInvalid("empName", "Name is required."); ok = false; }

    const doj = $("doj").value;
    if (!doj) { setInvalid("doj", "Date of joining is required."); ok = false; }
    else if (doj > todayIso()) { setInvalid("doj", "Date of joining cannot be in the future."); ok = false; }

    if (!$("gender").value) { setInvalid("gender", "Please select a gender."); ok = false; }

    const salary = parseFloat($("bsalary").value);
    if (isNaN(salary) || salary <= 0) { setInvalid("bsalary", "Salary must be greater than 0."); ok = false; }

    return ok;
}

function resetForm() {
    $("employeeForm").reset();
    clearValidation();
    $("empNo").value = "";
    $("btnSave").textContent = "Add Employee";
    $("doj").max = todayIso();
}

async function startEdit(id) {
    try {
        const e = await request(`${API}/${id}`);
        resetForm();
        $("empNo").value = e.empNo;
        $("empName").value = e.empName;
        $("doj").value = e.doj;
        $("gender").value = e.gender;
        $("bsalary").value = e.bsalary;
        $("btnSave").textContent = "Update Employee";
        $("employeeForm").scrollIntoView({ behavior: "smooth", block: "center" });
        $("empName").focus();
    } catch (err) {
        showAlert(err.message, "danger");
    }
}

async function saveEmployee(event) {
    event.preventDefault();
    if (!validateForm()) return;

    const id = $("empNo").value;
    const payload = {
        empName: $("empName").value.trim(),
        doj: $("doj").value,
        gender: $("gender").value,
        bsalary: parseFloat($("bsalary").value)
    };

    $("btnSave").disabled = true;
    try {
        if (id) {
            await request(`${API}/${id}`, { method: "PUT", body: JSON.stringify(payload) });
            showAlert("Employee updated successfully.");
        } else {
            await request(API, { method: "POST", body: JSON.stringify(payload) });
            showAlert("Employee added successfully.");
        }
        resetForm();
        await loadAll();
    } catch (err) {
        Object.entries(err.fieldErrors || {}).forEach(([field, msg]) => {
            if ($(field)) setInvalid(field, msg);
        });
        showAlert(err.message, "danger");
    } finally {
        $("btnSave").disabled = false;
    }
}

// ---------- delete ----------
function askDelete(id, name) {
    pendingDeleteId = id;
    $("deleteMessage").textContent = `Delete employee #${id} (${name})? This cannot be undone.`;
    deleteModal.show();
}

async function confirmDelete() {
    if (pendingDeleteId === null) return;
    try {
        await request(`${API}/${pendingDeleteId}`, { method: "DELETE" });
        showAlert("Employee deleted.");
        if ($("empNo").value === String(pendingDeleteId)) resetForm();
        await loadAll();
    } catch (err) {
        showAlert(err.message, "danger");
    } finally {
        pendingDeleteId = null;
        deleteModal.hide();
    }
}

// ---------- events ----------
$("employeeForm").addEventListener("submit", saveEmployee);
$("btnReset").addEventListener("click", resetForm);
$("btnRefresh").addEventListener("click", loadAll);
$("btnConfirmDelete").addEventListener("click", confirmDelete);

$("employeeBody").addEventListener("click", (ev) => {
    const btn = ev.target.closest("button[data-action]");
    if (!btn) return;
    const id = btn.dataset.id;
    if (btn.dataset.action === "edit") startEdit(id);
    else askDelete(id, btn.dataset.name);
});

$("prefixForm").addEventListener("submit", (ev) => {
    ev.preventDefault();
    const letter = $("prefixInput").value.trim();
    if (!letter) return showAlert("Enter a letter or prefix to search.", "warning");
    runReport("prefix", { letter }, `Name starts with "${letter}"`);
});

$("experienceForm").addEventListener("submit", (ev) => {
    ev.preventDefault();
    const years = $("experienceInput").value;
    if (years === "" || Number(years) < 0 || !Number.isInteger(Number(years))) {
        return showAlert("Enter a whole number of years (0 or more).", "warning");
    }
    runReport("experience", { years }, `Experience ≥ ${years} yrs`);
});

$("salaryForm").addEventListener("submit", (ev) => {
    ev.preventDefault();
    const minSalary = $("salaryInput").value;
    if (minSalary === "" || Number(minSalary) < 0) {
        return showAlert("Enter a minimum salary (0 or more).", "warning");
    }
    runReport("salary", { minSalary }, `Salary ≥ ${formatMoney(minSalary)}`);
});

$("btnShowAll").addEventListener("click", () => {
    ["prefixInput", "experienceInput", "salaryInput"].forEach((id) => ($(id).value = ""));
    loadAll();
});

resetForm();
loadAll();
