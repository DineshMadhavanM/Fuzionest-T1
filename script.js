/* ==========================================================================
   Fuzionest — Dealer Credit & Payment Management System
   Vanilla JavaScript Application Logic (Illustrative Sample Data)
   ========================================================================== */

'use strict';

// 1. Illustrative Sample Datasets
const SAMPLE_DEALERS = [
  {
    id: 'DLR-101',
    name: 'Sri Murugan Traders',
    location: 'Coimbatore',
    invoiceNo: 'INV-2026-0841',
    invoiceAmount: 850000,
    paidAmount: 850000,
    outstandingAmount: 0,
    dueDate: '2026-12-05',
    status: 'Paid',
    creditTerms: '45 Days',
    salesRep: 'Karthik R.',
    lastPaymentDate: '2026-12-03',
    notes: 'Full invoice settled via NEFT ahead of due date.'
  },
  {
    id: 'DLR-102',
    name: 'Kaveri Builders & Hardware',
    location: 'Chennai',
    invoiceNo: 'INV-2026-0865',
    invoiceAmount: 1240000,
    paidAmount: 640000,
    outstandingAmount: 600000,
    dueDate: '2026-12-24',
    status: 'Pending',
    creditTerms: '60 Days',
    salesRep: 'Priya S.',
    lastPaymentDate: '2026-11-28',
    notes: 'Part payment received; balance scheduled before month-end.'
  },
  {
    id: 'DLR-103',
    name: 'Vaigai Cement & Steel',
    location: 'Madurai',
    invoiceNo: 'INV-2026-0792',
    invoiceAmount: 960000,
    paidAmount: 310000,
    outstandingAmount: 650000,
    dueDate: '2026-12-05',
    status: 'Overdue',
    creditTerms: '45 Days',
    salesRep: 'Aravind K.',
    lastPaymentDate: '2026-11-12',
    notes: '12 days overdue; dealer requested 1-week extension.'
  },
  {
    id: 'DLR-104',
    name: 'Salem Infra Supplies',
    location: 'Salem',
    invoiceNo: 'INV-2026-0818',
    invoiceAmount: 720000,
    paidAmount: 200000,
    outstandingAmount: 520000,
    dueDate: '2026-12-09',
    status: 'Overdue',
    creditTerms: '30 Days',
    salesRep: 'Karthik R.',
    lastPaymentDate: '2026-11-19',
    notes: 'Follow-up call scheduled to confirm cheque clearance.'
  },
  {
    id: 'DLR-105',
    name: 'Bhavani Constructions Mart',
    location: 'Erode',
    invoiceNo: 'INV-2026-0880',
    invoiceAmount: 580000,
    paidAmount: 300000,
    outstandingAmount: 280000,
    dueDate: '2026-12-29',
    status: 'Pending',
    creditTerms: '45 Days',
    salesRep: 'Divya M.',
    lastPaymentDate: '2026-12-01',
    notes: 'Within 45-day credit window; reminder queued.'
  },
  {
    id: 'DLR-106',
    name: 'Noyyal Pipes & Sanitary',
    location: 'Tiruppur',
    invoiceNo: 'INV-2026-0833',
    invoiceAmount: 450000,
    paidAmount: 450000,
    outstandingAmount: 0,
    dueDate: '2026-12-10',
    status: 'Paid',
    creditTerms: '30 Days',
    salesRep: 'Priya S.',
    lastPaymentDate: '2026-12-09',
    notes: 'Cleared via RTGS on 09 Dec 2026.'
  },
  {
    id: 'DLR-107',
    name: 'Trichy Steels & Aggregates',
    location: 'Tiruchirappalli',
    invoiceNo: 'INV-2026-0804',
    invoiceAmount: 1100000,
    paidAmount: 500000,
    outstandingAmount: 600000,
    dueDate: '2026-12-02',
    status: 'Overdue',
    creditTerms: '60 Days',
    salesRep: 'Aravind K.',
    lastPaymentDate: '2026-11-15',
    notes: '15 days overdue; escalated to Sales Head review.'
  },
  {
    id: 'DLR-108',
    name: 'Nellai Timber & Roofing',
    location: 'Tirunelveli',
    invoiceNo: 'INV-2026-0891',
    invoiceAmount: 640000,
    paidAmount: 240000,
    outstandingAmount: 400000,
    dueDate: '2026-12-27',
    status: 'Pending',
    creditTerms: '45 Days',
    salesRep: 'Divya M.',
    lastPaymentDate: '2026-12-04',
    notes: 'Next instalment expected on 22 Dec 2026.'
  }
];

const SAMPLE_FOLLOWUPS = [
  {
    id: 'FU-201',
    dealerName: 'Vaigai Cement & Steel',
    outstandingAmount: 650000,
    lastFollowup: '2026-12-12',
    nextFollowup: '2026-12-17',
    salesRep: 'Aravind K.',
    status: 'Pending'
  },
  {
    id: 'FU-202',
    dealerName: 'Salem Infra Supplies',
    outstandingAmount: 520000,
    lastFollowup: '2026-12-11',
    nextFollowup: '2026-12-17',
    salesRep: 'Karthik R.',
    status: 'Pending'
  },
  {
    id: 'FU-203',
    dealerName: 'Trichy Steels & Aggregates',
    outstandingAmount: 600000,
    lastFollowup: '2026-12-10',
    nextFollowup: '2026-12-18',
    salesRep: 'Aravind K.',
    status: 'Pending'
  },
  {
    id: 'FU-204',
    dealerName: 'Kaveri Builders & Hardware',
    outstandingAmount: 600000,
    lastFollowup: '2026-12-13',
    nextFollowup: '2026-12-20',
    salesRep: 'Priya S.',
    status: 'Pending'
  },
  {
    id: 'FU-205',
    dealerName: 'Bhavani Constructions Mart',
    outstandingAmount: 280000,
    lastFollowup: '2026-12-14',
    nextFollowup: '2026-12-21',
    salesRep: 'Divya M.',
    status: 'Completed'
  },
  {
    id: 'FU-206',
    dealerName: 'Nellai Timber & Roofing',
    outstandingAmount: 400000,
    lastFollowup: '2026-12-15',
    nextFollowup: '2026-12-22',
    salesRep: 'Divya M.',
    status: 'Pending'
  }
];

const SAMPLE_PAYMENT_HISTORY = [
  { receiptId: 'RCP-4410', dealerName: 'Noyyal Pipes & Sanitary', location: 'Tiruppur', date: '2026-12-09', mode: 'RTGS', amount: 450000 },
  { receiptId: 'RCP-4408', dealerName: 'Nellai Timber & Roofing', location: 'Tirunelveli', date: '2026-12-04', mode: 'NEFT', amount: 240000 },
  { receiptId: 'RCP-4405', dealerName: 'Sri Murugan Traders', location: 'Coimbatore', date: '2026-12-03', mode: 'NEFT', amount: 850000 },
  { receiptId: 'RCP-4401', dealerName: 'Bhavani Constructions Mart', location: 'Erode', date: '2026-12-01', mode: 'Cheque', amount: 300000 },
  { receiptId: 'RCP-4396', dealerName: 'Kaveri Builders & Hardware', location: 'Chennai', date: '2026-11-28', mode: 'RTGS', amount: 640000 }
];

// 2. Application State
const state = {
  activeSection: 'dashboard',
  searchQuery: '',
  statusFilter: 'All',
  followupFilter: 'All',
  kpiPendingFollowups: 28, // Illustrative KPI baseline
  dealers: SAMPLE_DEALERS,
  followups: SAMPLE_FOLLOWUPS.map((item) => ({ ...item })),
  paymentHistory: SAMPLE_PAYMENT_HISTORY
};

const SECTION_TITLES = {
  dashboard: 'Dealer Payment Overview',
  dealers: 'Dealers Directory',
  outstanding: 'Outstanding Payments',
  followups: 'Follow-up Management',
  history: 'Payment History',
  reports: 'Problem Analysis & Reports',
  settings: 'Settings'
};

// 3. Formatting Helpers
function formatINR(amount) {
  return '₹' + Number(amount).toLocaleString('en-IN');
}

function formatDate(isoDate) {
  const date = new Date(isoDate + 'T00:00:00');
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 2600);
}

// 4. Render Functions
function renderCurrentDate() {
  const el = document.querySelector('#currentDateDisplay span');
  if (!el) return;
  const now = new Date();
  el.textContent = now.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
}

function renderDealersTable() {
  const tbody = document.getElementById('dealerTableBody');
  const countEl = document.getElementById('dealerResultCount');
  if (!tbody) return;

  const query = state.searchQuery.trim().toLowerCase();
  const filtered = state.dealers.filter((dealer) => {
    const matchesSearch =
      dealer.name.toLowerCase().includes(query) ||
      dealer.location.toLowerCase().includes(query);
    const matchesStatus =
      state.statusFilter === 'All' || dealer.status === state.statusFilter;

    // On Outstanding Payments tab, if filter is All, prioritize Pending/Overdue or show all filtered
    if (state.activeSection === 'outstanding' && state.statusFilter === 'All') {
      return matchesSearch && dealer.status !== 'Paid';
    }
    return matchesSearch && matchesStatus;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="8" style="text-align: center; padding: 28px; color: #64748b;">
          No dealers match your current search or status filter.
        </td>
      </tr>
    `;
  } else {
    tbody.innerHTML = filtered
      .map((dealer) => {
        const badgeClass =
          dealer.status === 'Paid'
            ? 'badge-paid'
            : dealer.status === 'Pending'
            ? 'badge-pending'
            : 'badge-overdue';

        return `
          <tr>
            <td>
              <span class="dealer-name-cell">${dealer.name}</span>
              <span class="dealer-code">${dealer.id} &bull; ${dealer.invoiceNo}</span>
            </td>
            <td>${dealer.location}</td>
            <td class="num">${formatINR(dealer.invoiceAmount)}</td>
            <td class="num">${formatINR(dealer.paidAmount)}</td>
            <td class="num"><strong>${formatINR(dealer.outstandingAmount)}</strong></td>
            <td>${formatDate(dealer.dueDate)}</td>
            <td><span class="badge ${badgeClass}">${dealer.status}</span></td>
            <td class="actions-col">
              <button class="btn btn-outline btn-sm view-dealer-btn" data-id="${dealer.id}" type="button">
                View
              </button>
            </td>
          </tr>
        `;
      })
      .join('');
  }

  if (countEl) {
    countEl.textContent = `Showing ${filtered.length} of ${state.dealers.length} sample dealers`;
  }
}

function renderFollowupsTable() {
  const tbody = document.getElementById('followupTableBody');
  const kpiEl = document.getElementById('kpiPendingFollowups');
  if (!tbody) return;

  const query = state.searchQuery.trim().toLowerCase();
  const filtered = state.followups.filter((item) => {
    const matchesSearch = item.dealerName.toLowerCase().includes(query);
    const matchesStatus =
      state.followupFilter === 'All' || item.status === state.followupFilter;
    return matchesSearch && matchesStatus;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" style="text-align: center; padding: 24px; color: #64748b;">
          No follow-ups match the selected filter.
        </td>
      </tr>
    `;
  } else {
    tbody.innerHTML = filtered
      .map((item) => {
        const isDone = item.status === 'Completed';
        const badgeClass = isDone ? 'badge-completed' : 'badge-pending';
        return `
          <tr>
            <td><span class="dealer-name-cell">${item.dealerName}</span></td>
            <td class="num"><strong>${formatINR(item.outstandingAmount)}</strong></td>
            <td>${formatDate(item.lastFollowup)}</td>
            <td>${formatDate(item.nextFollowup)}</td>
            <td>${item.salesRep}</td>
            <td><span class="badge ${badgeClass}">${item.status}</span></td>
            <td class="actions-col">
              <button
                class="btn btn-sm ${isDone ? 'btn-outline' : 'btn-emerald'} mark-followup-btn"
                data-id="${item.id}"
                type="button"
                ${isDone ? 'disabled' : ''}
              >
                ${isDone ? 'Completed' : 'Mark Completed'}
              </button>
            </td>
          </tr>
        `;
      })
      .join('');
  }

  if (kpiEl) {
    kpiEl.textContent = String(state.kpiPendingFollowups);
  }
}

function renderPaymentHistory() {
  const tbody = document.getElementById('paymentHistoryBody');
  if (!tbody) return;

  tbody.innerHTML = state.paymentHistory
    .map(
      (rec) => `
      <tr>
        <td><strong>${rec.receiptId}</strong></td>
        <td>${rec.dealerName}</td>
        <td>${rec.location}</td>
        <td>${formatDate(rec.date)}</td>
        <td><span class="badge badge-neutral">${rec.mode}</span></td>
        <td class="num"><strong>${formatINR(rec.amount)}</strong></td>
      </tr>
    `
    )
    .join('');
}

// 5. Chart.js Analytics Initialization
function initPaymentChart() {
  const canvas = document.getElementById('paymentAnalyticsChart');
  if (!canvas || typeof Chart === 'undefined') return;

  const ctx = canvas.getContext('2d');
  new Chart(ctx, {
    data: {
      labels: ['Jul 2026', 'Aug 2026', 'Sep 2026', 'Oct 2026', 'Nov 2026', 'Dec 2026'],
      datasets: [
        {
          type: 'bar',
          label: 'Monthly Collections (₹ Lakhs)',
          data: [31.5, 34.2, 33.8, 37.4, 39.1, 41.6],
          backgroundColor: '#059669',
          borderRadius: 5,
          barPercentage: 0.6
        },
        {
          type: 'bar',
          label: 'Outstanding Amount (₹ Lakhs)',
          data: [48.2, 46.5, 47.0, 44.9, 43.6, 42.8],
          backgroundColor: '#122c4f',
          borderRadius: 5,
          barPercentage: 0.6
        },
        {
          type: 'line',
          label: 'Collection Trend (₹ Lakhs)',
          data: [31.5, 34.2, 33.8, 37.4, 39.1, 41.6],
          borderColor: '#d97706',
          backgroundColor: '#d97706',
          borderWidth: 2.5,
          tension: 0.3,
          pointRadius: 4,
          pointHoverRadius: 5
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: 'index',
        intersect: false
      },
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          callbacks: {
            label: (context) => `${context.dataset.label}: ₹${context.parsed.y} Lakhs`
          }
        }
      },
      scales: {
        x: {
          grid: {
            display: false
          },
          ticks: {
            color: '#475569',
            font: { size: 12 }
          }
        },
        y: {
          beginAtZero: true,
          grid: {
            color: '#e2e8f0'
          },
          ticks: {
            color: '#475569',
            font: { size: 12 },
            callback: (val) => '₹' + val + 'L'
          }
        }
      }
    }
  });
}

// 6. Navigation & Section Switching
function switchSection(sectionKey) {
  state.activeSection = sectionKey;

  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.section === sectionKey);
  });

  const pageTitle = document.getElementById('pageTitle');
  if (pageTitle) {
    pageTitle.textContent = SECTION_TITLES[sectionKey] || 'Dealer Payment Overview';
  }

  document.querySelectorAll('.dashboard-section').forEach((sec) => {
    const allowed = (sec.dataset.views || '').split(' ');
    sec.classList.toggle('hidden-view', !allowed.includes(sectionKey));
  });

  renderDealersTable();
  closeMobileSidebar();
}

function openMobileSidebar() {
  document.getElementById('sidebar')?.classList.add('open');
  document.getElementById('sidebarBackdrop')?.classList.add('open');
}

function closeMobileSidebar() {
  document.getElementById('sidebar')?.classList.remove('open');
  document.getElementById('sidebarBackdrop')?.classList.remove('open');
}

// 7. Dealer Details Modal
function openDealerModal(dealerId) {
  const dealer = state.dealers.find((d) => d.id === dealerId);
  if (!dealer) return;

  const modal = document.getElementById('dealerModal');
  const titleEl = document.getElementById('modalDealerTitle');
  const subEl = document.getElementById('modalDealerSubtitle');
  const bodyEl = document.getElementById('modalBody');

  if (!modal || !titleEl || !subEl || !bodyEl) return;

  titleEl.textContent = dealer.name;
  subEl.textContent = `${dealer.location}, Tamil Nadu • ${dealer.creditTerms} Credit Terms`;

  const badgeClass =
    dealer.status === 'Paid'
      ? 'badge-paid'
      : dealer.status === 'Pending'
      ? 'badge-pending'
      : 'badge-overdue';

  bodyEl.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center;">
      <span style="font-size:12.5px; color:#64748b;">Invoice: <strong>${dealer.invoiceNo}</strong></span>
      <span class="badge ${badgeClass}">${dealer.status}</span>
    </div>
    <div class="detail-grid">
      <div class="detail-box">
        <span>Invoice Amount</span>
        <strong>${formatINR(dealer.invoiceAmount)}</strong>
      </div>
      <div class="detail-box">
        <span>Paid Amount</span>
        <strong>${formatINR(dealer.paidAmount)}</strong>
      </div>
      <div class="detail-box">
        <span>Outstanding Balance</span>
        <strong>${formatINR(dealer.outstandingAmount)}</strong>
      </div>
      <div class="detail-box">
        <span>Due Date</span>
        <strong>${formatDate(dealer.dueDate)}</strong>
      </div>
      <div class="detail-box">
        <span>Assigned Sales Rep</span>
        <strong>${dealer.salesRep}</strong>
      </div>
      <div class="detail-box">
        <span>Last Payment Date</span>
        <strong>${formatDate(dealer.lastPaymentDate)}</strong>
      </div>
    </div>
    <div class="detail-box">
      <span>Accounts &amp; Follow-up Note</span>
      <p style="margin:4px 0 0; font-size:13px; color:#334155;">${dealer.notes}</p>
    </div>
  `;

  modal.classList.remove('hidden');
}

function closeDealerModal() {
  document.getElementById('dealerModal')?.classList.add('hidden');
}

// 8. Event Listeners
function bindEvents() {
  // Sidebar navigation
  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      switchSection(btn.dataset.section);
    });
  });

  // Mobile sidebar open/close
  document.getElementById('openSidebarBtn')?.addEventListener('click', openMobileSidebar);
  document.getElementById('closeSidebarBtn')?.addEventListener('click', closeMobileSidebar);
  document.getElementById('sidebarBackdrop')?.addEventListener('click', closeMobileSidebar);

  // Search dealers
  document.getElementById('globalSearchInput')?.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderDealersTable();
    renderFollowupsTable();
  });

  // Status filter buttons
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.statusFilter = btn.dataset.status;
      renderDealersTable();
    });
  });

  // Follow-up status filter
  document.getElementById('followupFilterSelect')?.addEventListener('change', (e) => {
    state.followupFilter = e.target.value;
    renderFollowupsTable();
  });

  // Dealer table "View" button delegation
  document.getElementById('dealerTableBody')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.view-dealer-btn');
    if (btn) {
      openDealerModal(btn.dataset.id);
    }
  });

  // Follow-up table "Mark Completed" button delegation
  document.getElementById('followupTableBody')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.mark-followup-btn');
    if (!btn) return;
    const item = state.followups.find((f) => f.id === btn.dataset.id);
    if (!item || item.status === 'Completed') return;

    item.status = 'Completed';
    if (state.kpiPendingFollowups > 0) {
      state.kpiPendingFollowups -= 1;
    }
    renderFollowupsTable();
    showToast(`Follow-up marked completed for ${item.dealerName}`);
  });

  // Notifications dropdown
  const notifBtn = document.getElementById('notificationBtn');
  const notifDropdown = document.getElementById('notificationDropdown');
  notifBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const isHidden = notifDropdown.classList.toggle('hidden');
    notifBtn.setAttribute('aria-expanded', String(!isHidden));
  });

  document.addEventListener('click', (e) => {
    if (notifDropdown && !notifDropdown.classList.contains('hidden')) {
      if (!notifDropdown.contains(e.target) && !notifBtn.contains(e.target)) {
        notifDropdown.classList.add('hidden');
        notifBtn.setAttribute('aria-expanded', 'false');
      }
    }
  });

  // Modal close handlers
  document.getElementById('closeModalBtn')?.addEventListener('click', closeDealerModal);
  document.getElementById('modalDoneBtn')?.addEventListener('click', closeDealerModal);
  document.getElementById('dealerModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'dealerModal') closeDealerModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDealerModal();
  });

  // Export PDF / Print
  document.getElementById('printReportBtn')?.addEventListener('click', () => {
    window.print();
  });
}

// 9. Initialize App
document.addEventListener('DOMContentLoaded', () => {
  renderCurrentDate();
  renderDealersTable();
  renderFollowupsTable();
  renderPaymentHistory();
  initPaymentChart();
  bindEvents();
});
