(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const table = $("#employeeTable");
  const tbody = $("tbody", table);
  const searchInput = $("#searchInput");
  const resultCount = $("#resultCount");
  const emptyState = $("#emptyState");
  const emptyTitle = $("#emptyTitle");
  const emptyText = $("#emptyText");
  const deptButtons = $$(".dept-link");

  let activeDept = "";
  let sortKey = null;
  let sortDir = 1;

  /* ---------- Filter, search, sort ---------- */
  function applyFilters() {
    const q = searchInput.value.trim().toLowerCase();
    const rows = $$("tr", tbody);
    let shown = 0;

    rows.forEach((row) => {
      const matchesDept = !activeDept || row.dataset.dept === activeDept;
      const matchesText =
        !q ||
        row.dataset.name.toLowerCase().includes(q) ||
        row.dataset.empid.toLowerCase().includes(q);
      const visible = matchesDept && matchesText;
      row.hidden = !visible;
      if (visible) shown++;
    });

    const total = rows.length;
    resultCount.textContent = total ? `Showing ${shown} of ${total}` : "";
    table.hidden = shown === 0;
    emptyState.hidden = shown !== 0;

    if (total === 0) {
      emptyTitle.textContent = "No employees yet";
      emptyText.textContent = "Add your first employee to start building the roster.";
    } else if (shown === 0) {
      emptyTitle.textContent = "No matching employees";
      emptyText.textContent = "Try a different name or ID, or choose another department.";
    }
  }

  function applySort() {
    if (!sortKey) return;
    const rows = $$("tr", tbody);
    rows.sort((a, b) => {
      let x = a.dataset[sortKey];
      let y = b.dataset[sortKey];
      if (sortKey === "salary") return (parseFloat(x) - parseFloat(y)) * sortDir;
      return x.localeCompare(y, undefined, { numeric: true, sensitivity: "base" }) * sortDir;
    });
    rows.forEach((r) => tbody.appendChild(r));
  }

  $$("th.sortable", table).forEach((th) => {
    th.addEventListener("click", () => {
      const key = th.dataset.key;
      sortDir = sortKey === key ? -sortDir : 1;
      sortKey = key;
      $$("th.sortable", table).forEach((h) => h.classList.remove("sort-asc", "sort-desc"));
      th.classList.add(sortDir === 1 ? "sort-asc" : "sort-desc");
      applySort();
    });
  });

  deptButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeDept = btn.dataset.dept;
      deptButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
      applyFilters();
    });
  });

  searchInput.addEventListener("input", applyFilters);

  /* ---------- Drawer (add / edit) ---------- */
  const drawer = $("#drawer");
  const drawerOverlay = $("#drawerOverlay");
  const form = $("#employeeForm");
  const drawerTitle = $("#drawerTitle");
  const saveBtn = $("#saveBtn");
  const createUrl = form.getAttribute("action");
  const fields = {
    name: $("#f_name"),
    department: $("#f_department"),
    employee_id: $("#f_empid"),
    salary: $("#f_salary"),
    date_of_employment: $("#f_date"),
  };
  let lastFocus = null;

  function openOverlay(el) {
    el.hidden = false;
    requestAnimationFrame(() => el.classList.add("is-open"));
  }
  function closeOverlay(el) {
    el.classList.remove("is-open");
    setTimeout(() => { el.hidden = true; }, 200);
  }

  function openDrawer(row) {
    lastFocus = document.activeElement;
    Object.values(fields).forEach((f) => f.classList.remove("is-invalid"));

    if (row) {
      drawerTitle.textContent = "Edit employee";
      saveBtn.textContent = "Save changes";
      form.action = row.dataset.editUrl;
      fields.name.value = row.dataset.name;
      fields.department.value = row.dataset.dept;
      fields.employee_id.value = row.dataset.empid;
      fields.salary.value = row.dataset.salary;
      fields.date_of_employment.value = row.dataset.date;
    } else {
      drawerTitle.textContent = "Add employee";
      saveBtn.textContent = "Save employee";
      form.action = createUrl;
      form.reset();
      fields.department.value = "";
    }

    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    openOverlay(drawerOverlay);
    setTimeout(() => fields.name.focus(), 280);
  }

  function closeDrawer() {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    closeOverlay(drawerOverlay);
    if (lastFocus) lastFocus.focus();
  }

  $("#addBtn").addEventListener("click", () => openDrawer(null));
  $$(".js-close").forEach((b) => b.addEventListener("click", closeDrawer));
  drawerOverlay.addEventListener("click", closeDrawer);

  tbody.addEventListener("click", (e) => {
    const row = e.target.closest("tr");
    if (!row) return;
    if (e.target.closest(".js-edit")) openDrawer(row);
    if (e.target.closest(".js-delete")) openDelete(row);
  });

  form.addEventListener("submit", (e) => {
    let firstBad = null;
    Object.values(fields).forEach((f) => {
      const bad = !f.value.trim();
      f.classList.toggle("is-invalid", bad);
      if (bad && !firstBad) firstBad = f;
    });
    if (firstBad) {
      e.preventDefault();
      firstBad.focus();
      showToast("Fill in every field before saving.", "error");
    }
  });

  /* ---------- Delete dialog ---------- */
  const deleteDialog = $("#deleteDialog");
  const deleteOverlay = $("#deleteOverlay");
  const deleteForm = $("#deleteForm");

  function openDelete(row) {
    lastFocus = document.activeElement;
    deleteForm.action = row.dataset.deleteUrl;
    $("#deleteText").textContent =
      `${row.dataset.name} (${row.dataset.empid}) will be removed permanently. This can't be undone.`;
    deleteDialog.classList.add("is-open");
    deleteDialog.setAttribute("aria-hidden", "false");
    openOverlay(deleteOverlay);
    $(".js-close-delete").focus();
  }
  function closeDelete() {
    deleteDialog.classList.remove("is-open");
    deleteDialog.setAttribute("aria-hidden", "true");
    closeOverlay(deleteOverlay);
    if (lastFocus) lastFocus.focus();
  }
  $(".js-close-delete").addEventListener("click", closeDelete);
  deleteOverlay.addEventListener("click", closeDelete);

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (deleteDialog.classList.contains("is-open")) closeDelete();
    else if (drawer.classList.contains("is-open")) closeDrawer();
  });

  /* ---------- Toasts ---------- */
  const toasts = $("#toasts");
  function dismiss(t) {
    t.classList.add("is-leaving");
    setTimeout(() => t.remove(), 320);
  }
  function showToast(text, type) {
    const t = document.createElement("div");
    t.className = "toast " + (type || "success");
    t.setAttribute("role", "status");
    t.textContent = text;
    toasts.appendChild(t);
    setTimeout(() => dismiss(t), 4500);
  }
  $$(".toast", toasts).forEach((t) => setTimeout(() => dismiss(t), 4500));

  applyFilters();
})();
