/* ==========================================================================
   CarePulse Doctor Admin Portal - Analytics, Patient EMR & Doctor Reference
   ========================================================================== */

let charts = {};
let activePatientId = null;

document.addEventListener('DOMContentLoaded', () => {
  const auth = ClinicStore.getAuth();
  if (!auth) {
    window.location.href = 'login.html';
    return;
  }

  document.getElementById('docNameDisplay').textContent = auth.name;
  document.getElementById('docRoleDisplay').textContent = auth.role;

  // Sidebar Tab Switching
  const tabMeta = {
    analytics: ['Clinic Analytics Overview', 'Real-time patient volume, department revenue, and clinical operations'],
    patients: ['Patient Directory & EMR', 'Complete patient charts, vitals, allergies, and prescriptions'],
    appointments: ['Appointment Schedule', 'Manage scheduled visits and incoming website bookings'],
    reference: ['Doctor Clinical Reference', 'Point-of-care normal vitals, medication dosages, and triage protocols'],
    messages: ['Patient Inquiries Inbox', 'Messages submitted via the public Contact page']
  };

  document.querySelectorAll('.sidebar-btn[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      document.querySelectorAll('.sidebar-btn[data-tab]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
      document.getElementById(`tab-${tab}`).classList.add('active');
      document.getElementById('pageTitle').textContent = tabMeta[tab][0];
      document.getElementById('pageSubtitle').textContent = tabMeta[tab][1];
      if (tab === 'analytics') renderAnalytics();
    });
  });

  // Logout & Reset
  document.getElementById('logoutBtn').addEventListener('click', () => {
    ClinicStore.logout();
    window.location.href = 'login.html';
  });

  document.getElementById('resetDemoBtn').addEventListener('click', () => {
    ClinicStore.resetDemoData();
    showToast('Demo clinic data restored to defaults.');
    renderAll();
  });

  // Filters
  document.getElementById('patientSearch').addEventListener('input', renderPatientsTable);
  document.getElementById('patientStatusFilter').addEventListener('change', renderPatientsTable);
  document.getElementById('aptStatusFilter').addEventListener('change', renderAppointmentsTable);
  document.getElementById('medSearch').addEventListener('input', renderClinicalReference);

  // Add Patient Form
  document.getElementById('addPatientForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target;
    ClinicStore.addPatient({
      name: f.name.value.trim(),
      age: parseInt(f.age.value, 10),
      gender: f.gender.value,
      bloodGroup: f.bloodGroup.value,
      phone: f.phone.value.trim(),
      email: `${f.name.value.trim().toLowerCase().replace(/\s+/g, '.')}@example.com`,
      doctor: f.doctor.value,
      allergies: f.allergies.value.trim() || 'None Known',
      conditions: f.conditions.value.trim() || 'General Checkup',
      notes: f.notes.value.trim() || 'Initial intake completed.',
      status: 'Active',
      lastVisit: new Date().toISOString().slice(0, 10)
    });
    f.reset();
    closeModal('addPatientModal');
    showToast('New patient added to EMR.');
    renderAll();
  });

  renderAll();
});

function renderAll() {
  renderAnalytics();
  renderPatientsTable();
  renderAppointmentsTable();
  renderClinicalReference();
  renderMessages();
  if (window.lucide) window.lucide.createIcons();
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

function openAddPatientModal() {
  document.getElementById('addPatientModal').classList.add('open');
}

/* ---------------- ANALYTICS & CHARTS ---------------- */
function renderAnalytics() {
  const patients = ClinicStore.getPatients();
  const appointments = ClinicStore.getAppointments();
  const messages = ClinicStore.getMessages();

  const totalRx = patients.reduce((acc, p) => acc + (p.prescriptions ? p.prescriptions.length : 0), 0);
  const estRevenue = appointments.length * 115 + patients.length * 85;

  document.getElementById('kpiGrid').innerHTML = `
    <div class="kpi-card">
      <div>
        <div class="kpi-label">Total Registered Patients</div>
        <div class="kpi-value">${patients.length}</div>
        <div class="kpi-trend up">+12% this month</div>
      </div>
      <div class="icon-box" style="margin:0;"><i data-lucide="users"></i></div>
    </div>
    <div class="kpi-card">
      <div>
        <div class="kpi-label">Appointments Queue</div>
        <div class="kpi-value">${appointments.length}</div>
        <div class="kpi-trend up">${appointments.filter(a => a.status === 'Scheduled').length} scheduled</div>
      </div>
      <div class="icon-box blue" style="margin:0;"><i data-lucide="calendar-check"></i></div>
    </div>
    <div class="kpi-card">
      <div>
        <div class="kpi-label">Est. Monthly Revenue</div>
        <div class="kpi-value">\$${estRevenue.toLocaleString()}</div>
        <div class="kpi-trend up">+8.4% vs last month</div>
      </div>
      <div class="icon-box amber" style="margin:0;"><i data-lucide="dollar-sign"></i></div>
    </div>
    <div class="kpi-card">
      <div>
        <div class="kpi-label">Active Prescriptions</div>
        <div class="kpi-value">${totalRx}</div>
        <div class="kpi-trend warn">${messages.length} patient inquiries</div>
      </div>
      <div class="icon-box" style="margin:0;"><i data-lucide="pill"></i></div>
    </div>
  `;

  if (!window.Chart) return;

  Object.values(charts).forEach((c) => c && c.destroy());

  // 1. Visits & Revenue
  charts.visits = new Chart(document.getElementById('visitsRevenueChart'), {
    type: 'bar',
    data: {
      labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      datasets: [
        {
          label: 'Patient Visits',
          data: [210, 245, 238, 280, 310, 335 + patients.length],
          backgroundColor: 'rgba(79, 70, 229, 0.85)',
          borderRadius: 8
        },
        {
          label: 'Revenue ($100s)',
          data: [195, 225, 218, 260, 295, Math.round(estRevenue / 100) + 290],
          type: 'line',
          borderColor: '#10b981',
          backgroundColor: 'rgba(16, 185, 129, 0.12)',
          tension: 0.35,
          fill: true
        }
      ]
    },
    options: { responsive: true, maintainAspectRatio: false }
  });

  // 2. Department Doughnut
  charts.dept = new Chart(document.getElementById('departmentChart'), {
    type: 'doughnut',
    data: {
      labels: ['General Medicine', 'Cardiology', 'Pediatrics', 'Dental', 'Diagnostics'],
      datasets: [{
        data: [38, 22, 18, 12, 10],
        backgroundColor: ['#4f46e5', '#7c3aed', '#10b981', '#f59e0b', '#06b6d4']
      }]
    },
    options: { responsive: true, maintainAspectRatio: false, cutout: '64%' }
  });

  // 3. Age Demographics from live patients
  const ageBuckets = [0, 0, 0, 0];
  patients.forEach((p) => {
    if (p.age <= 18) ageBuckets[0]++;
    else if (p.age <= 35) ageBuckets[1]++;
    else if (p.age <= 55) ageBuckets[2]++;
    else ageBuckets[3]++;
  });

  charts.age = new Chart(document.getElementById('ageChart'), {
    type: 'bar',
    data: {
      labels: ['0–18 yrs', '19–35 yrs', '36–55 yrs', '56+ yrs'],
      datasets: [{
        label: 'Patients',
        data: ageBuckets,
        backgroundColor: ['#818cf8', '#4f46e5', '#7c3aed', '#10b981'],
        borderRadius: 6
      }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
  });

  // 4. Appointment Status
  const statuses = ['Scheduled', 'Pending', 'Completed', 'Cancelled'];
  const statusCounts = statuses.map(s => appointments.filter(a => a.status === s).length);
  charts.apt = new Chart(document.getElementById('aptStatusChart'), {
    type: 'polarArea',
    data: {
      labels: statuses,
      datasets: [{
        data: statusCounts,
        backgroundColor: ['#4f46e5', '#f59e0b', '#10b981', '#f43f5e']
      }]
    },
    options: { responsive: true, maintainAspectRatio: false }
  });

  if (window.lucide) window.lucide.createIcons();
}

/* ---------------- PATIENTS & EMR ---------------- */
function renderPatientsTable() {
  const query = document.getElementById('patientSearch').value.trim().toLowerCase();
  const status = document.getElementById('patientStatusFilter').value;
  const list = ClinicStore.getPatients().filter((p) => {
    const matchStatus = status === 'All' || p.status === status;
    const matchQuery = !query ||
      p.name.toLowerCase().includes(query) ||
      p.id.toLowerCase().includes(query) ||
      (p.conditions || '').toLowerCase().includes(query);
    return matchStatus && matchQuery;
  });

  const tbody = document.getElementById('patientsTableBody');
  tbody.innerHTML = list.map((p) => {
    const badgeClass = p.status === 'Active' ? 'badge-success' : p.status === 'Follow-up' ? 'badge-warning' : 'badge-secondary';
    return `
      <tr>
        <td><strong>${p.id}</strong></td>
        <td>
          <strong>${p.name}</strong><br>
          <small style="color:var(--ink-subtle);">${p.phone}</small>
        </td>
        <td>${p.age} yrs / ${p.gender}</td>
        <td><span class="badge badge-danger">${p.bloodGroup}</span></td>
        <td>
          <div>${p.conditions || '—'}</div>
          <small style="color:#be123c;">Allergy: ${p.allergies || 'None'}</small>
        </td>
        <td><span class="badge ${badgeClass}">${p.status}</span></td>
        <td>
          <div style="display:flex; gap:6px;">
            <button class="btn btn-primary btn-sm" onclick="openPatientChart('${p.id}')">Chart / Rx</button>
            <button class="btn btn-outline btn-sm" style="color:var(--danger);" onclick="removePatient('${p.id}')">Delete</button>
          </div>
        </td>
      </tr>
    `;
  }).join('') || `<tr><td colspan="7" style="text-align:center; padding:28px; color:var(--ink-subtle);">No matching patients found.</td></tr>`;
}

function openPatientChart(id) {
  activePatientId = id;
  const p = ClinicStore.getPatients().find((item) => item.id === id);
  if (!p) return;

  document.getElementById('chartPatientName').textContent = `${p.name} (${p.id})`;
  document.getElementById('chartPatientMeta').textContent = `${p.age} yrs • ${p.gender} • Blood: ${p.bloodGroup} • Primary MD: ${p.doctor}`;

  const body = document.getElementById('patientChartBody');
  body.innerHTML = `
    <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:10px;">
      <span class="badge badge-danger">Allergies: ${p.allergies}</span>
      <span class="badge badge-primary">Conditions: ${p.conditions}</span>
      <span class="badge badge-secondary">Status: ${p.status}</span>
    </div>

    <div class="vitals-grid">
      <div class="vital-box"><small>Blood Pressure</small><strong>${p.vitals.bp}</strong></div>
      <div class="vital-box"><small>Heart Rate</small><strong>${p.vitals.hr}</strong></div>
      <div class="vital-box"><small>Temp</small><strong>${p.vitals.temp}</strong></div>
      <div class="vital-box"><small>SpO2</small><strong>${p.vitals.spo2}</strong></div>
      <div class="vital-box"><small>Weight</small><strong>${p.vitals.weight}</strong></div>
    </div>

    <div style="margin-bottom:18px;">
      <h4 style="margin-bottom:6px;">Doctor's Clinical Notes</h4>
      <textarea id="chartClinicalNotes" rows="2" class="form-control">${p.notes || ''}</textarea>
      <div style="display:flex; gap:10px; margin-top:8px; align-items:center;">
        <select id="chartStatusSelect" class="form-control" style="width:160px;">
          <option ${p.status === 'Active' ? 'selected' : ''}>Active</option>
          <option ${p.status === 'Follow-up' ? 'selected' : ''}>Follow-up</option>
          <option ${p.status === 'Discharged' ? 'selected' : ''}>Discharged</option>
        </select>
        <button class="btn btn-primary btn-sm" onclick="saveChartNotes()">Save Notes &amp; Status</button>
      </div>
    </div>

    <div class="grid-2">
      <div>
        <h4 style="margin-bottom:10px;">Active Prescriptions (${p.prescriptions.length})</h4>
        <div class="record-timeline" style="margin-bottom:12px;">
          ${p.prescriptions.map(rx => `
            <div class="record-item">
              <strong>${rx.drug}</strong>
              <div style="font-size:0.84rem; color:var(--ink-muted);">${rx.dosage} • ${rx.duration}</div>
            </div>
          `).join('') || '<p style="font-size:0.85rem; color:var(--ink-subtle);">No active prescriptions.</p>'}
        </div>
        <form onsubmit="addPrescriptionToChart(event)" style="display:flex; flex-direction:column; gap:8px;">
          <input type="text" id="rxDrug" class="form-control" placeholder="Drug name & strength (e.g. Amoxicillin 500mg)" required />
          <div style="display:flex; gap:8px;">
            <input type="text" id="rxDosage" class="form-control" placeholder="Dosage (e.g. 1 tab TID)" required />
            <input type="text" id="rxDuration" class="form-control" placeholder="Days (e.g. 7 days)" required />
          </div>
          <button type="submit" class="btn btn-outline btn-sm">+ Add Prescription</button>
        </form>
      </div>

      <div>
        <h4 style="margin-bottom:10px;">Visit History (${p.visits.length})</h4>
        <div class="record-timeline">
          ${p.visits.map(v => `
            <div class="record-item" style="border-left-color:var(--secondary);">
              <strong>${v.date} — ${v.reason}</strong>
              <div style="font-size:0.84rem; color:var(--ink-muted);">Dx: ${v.diagnosis} (${v.doctor})</div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;

  document.getElementById('patientChartModal').classList.add('open');
}

function saveChartNotes() {
  if (!activePatientId) return;
  const notes = document.getElementById('chartClinicalNotes').value;
  const status = document.getElementById('chartStatusSelect').value;
  ClinicStore.updatePatient(activePatientId, { notes, status });
  showToast('Patient chart updated.');
  renderAll();
}

function addPrescriptionToChart(e) {
  e.preventDefault();
  const p = ClinicStore.getPatients().find((item) => item.id === activePatientId);
  if (!p) return;
  const updatedRx = [
    ...p.prescriptions,
    {
      drug: document.getElementById('rxDrug').value.trim(),
      dosage: document.getElementById('rxDosage').value.trim(),
      duration: document.getElementById('rxDuration').value.trim(),
      date: new Date().toISOString().slice(0, 10)
    }
  ];
  ClinicStore.updatePatient(activePatientId, { prescriptions: updatedRx });
  showToast('Prescription added to patient record.');
  openPatientChart(activePatientId);
  renderAnalytics();
}

function removePatient(id) {
  ClinicStore.deletePatient(id);
  showToast('Patient record removed.', 'error');
  renderAll();
}

/* ---------------- APPOINTMENTS ---------------- */
function renderAppointmentsTable() {
  const filter = document.getElementById('aptStatusFilter').value;
  const list = ClinicStore.getAppointments().filter((a) => filter === 'All' || a.status === filter);
  const tbody = document.getElementById('appointmentsTableBody');

  tbody.innerHTML = list.map((a) => {
    const badgeClass = a.status === 'Completed' ? 'badge-success' : a.status === 'Scheduled' ? 'badge-primary' : a.status === 'Pending' ? 'badge-warning' : 'badge-danger';
    return `
      <tr>
        <td><strong>${a.id}</strong></td>
        <td><strong>${a.patientName}</strong><br><small style="color:var(--ink-subtle);">${a.phone}</small></td>
        <td>${a.service}</td>
        <td>${a.doctor}</td>
        <td>${a.date}<br><small style="color:var(--ink-subtle);">${a.time}</small></td>
        <td><span class="badge ${badgeClass}">${a.status}</span></td>
        <td>
          <select class="form-control" style="padding:6px 10px; font-size:0.82rem;" onchange="changeAptStatus('${a.id}', this.value)">
            <option value="Scheduled" ${a.status === 'Scheduled' ? 'selected' : ''}>Scheduled</option>
            <option value="Pending" ${a.status === 'Pending' ? 'selected' : ''}>Pending</option>
            <option value="Completed" ${a.status === 'Completed' ? 'selected' : ''}>Completed</option>
            <option value="Cancelled" ${a.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
          </select>
        </td>
      </tr>
    `;
  }).join('') || `<tr><td colspan="7" style="text-align:center; padding:24px;">No appointments in this filter.</td></tr>`;
}

function changeAptStatus(id, status) {
  ClinicStore.updateAppointmentStatus(id, status);
  showToast(`Appointment ${id} marked as ${status}.`);
  renderAll();
}

/* ---------------- DOCTOR CLINICAL REFERENCE & MESSAGES ---------------- */
function renderClinicalReference() {
  document.getElementById('vitalsRefBody').innerHTML = CLINICAL_REFERENCE.vitalsRanges.map((v) => `
    <tr>
      <td><strong>${v.parameter}</strong></td>
      <td>${v.normal}</td>
      <td style="color:#be123c; font-weight:500;">${v.alert}</td>
    </tr>
  `).join('');

  const q = (document.getElementById('medSearch').value || '').trim().toLowerCase();
  const meds = CLINICAL_REFERENCE.medications.filter(
    (m) => !q || m.name.toLowerCase().includes(q) || m.class.toLowerCase().includes(q)
  );
  document.getElementById('medRefBody').innerHTML = meds.map((m) => `
    <tr>
      <td><strong>${m.name}</strong><br><small style="color:var(--ink-subtle);">${m.class}</small></td>
      <td>${m.adultDose}</td>
      <td style="font-size:0.84rem; color:var(--ink-muted);">${m.notes}</td>
    </tr>
  `).join('');
}

function renderMessages() {
  const msgs = ClinicStore.getMessages();
  document.getElementById('messagesGrid').innerHTML = msgs.map((m) => `
    <div class="card">
      <div style="display:flex; justify-content:space-between; margin-bottom:10px;">
        <span class="badge badge-primary">${m.subject}</span>
        <small style="color:var(--ink-subtle);">${m.date}</small>
      </div>
      <h4>${m.name}</h4>
      <small style="color:var(--ink-subtle);">${m.email} • ${m.phone}</small>
      <p style="margin-top:12px; color:var(--ink-muted); font-size:0.92rem;">${m.message}</p>
    </div>
  `).join('') || '<div class="card"><p>No patient messages yet.</p></div>';
}

function exportPatientsJSON() {
  const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(ClinicStore.getPatients(), null, 2));
  const a = document.createElement('a');
  a.href = dataStr;
  a.download = `carepulse_patients_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  showToast('Exported patient EMR data as JSON.');
}
