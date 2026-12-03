const STORAGE_KEY = 'interncheck';

const SAMPLE_RECORDS = [
  {
    id: 1,
    senderEmail: 'internships9921@gmail.com',
    receivedEmail: 'arun@college.edu',
    phone: '9876501234',
    orgDetails: 'FutureTech Solutions',
    contactPerson: 'Rahul',
    feeStatus: 'amount',
    feeAmount: 2000,
    risk: 'High Risk',
    reason: 'Odd sender email with numbers on Gmail; urgent ₹2,000 fee requested on call.'
  },
  {
    id: 2,
    senderEmail: 'careers@zoho.com',
    receivedEmail: 'arun@college.edu',
    phone: '',
    orgDetails: 'Zoho Corporation, Chennai',
    contactPerson: 'Priya',
    feeStatus: 'zero',
    feeAmount: 0,
    risk: 'Low Risk',
    reason: 'Verified company domain (zoho.com) and no fee requested.'
  }
];

function handleResetHook() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('reset') === '1') {
    localStorage.removeItem(STORAGE_KEY);
    history.replaceState(null, '', location.pathname);
  }
}

function loadRecords() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_RECORDS));
    return SAMPLE_RECORDS.slice();
  }
  try {
    return JSON.parse(raw);
  } catch (e) {
    return SAMPLE_RECORDS.slice();
  }
}

function getBadgeClass(risk) {
  if (risk === 'High Risk') return 'badge badge-high';
  if (risk === 'Medium Risk') return 'badge badge-medium';
  return 'badge badge-low';
}

function renderRecords(records) {
  const tbody = document.getElementById('records-body');
  tbody.innerHTML = '';

  records.forEach((rec) => {
    const row = document.createElement('tr');
    row.className = 'record-row';
    row.innerHTML = `
      <td>${rec.senderEmail}</td>
      <td>${rec.receivedEmail}</td>
      <td><span class="${getBadgeClass(rec.risk)}">${rec.risk}</span></td>
    `;

    const detailRow = document.createElement('tr');
    detailRow.className = 'detail-row';
    detailRow.hidden = true;
    detailRow.innerHTML = `
      <td colspan="3">
        <strong>Why:</strong> ${rec.reason}<br>
        <strong>Organisation:</strong> ${rec.orgDetails || 'Not provided'}<br>
        <strong>Phone:</strong> ${rec.phone || 'Not provided'}<br>
        <strong>Contact person:</strong> ${rec.contactPerson || 'Not provided'}
      </td>
    `;

    row.addEventListener('click', () => {
      detailRow.hidden = !detailRow.hidden;
    });

    tbody.appendChild(row);
    tbody.appendChild(detailRow);
  });
}

handleResetHook();
const records = loadRecords();
renderRecords(records);

document.getElementById('fee-status').addEventListener('change', (e) => {
  const wrap = document.getElementById('fee-amount-wrap');
  wrap.hidden = e.target.value !== 'amount';
});

document.getElementById('check-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const resultBox = document.getElementById('result-box');
  resultBox.hidden = false;
  resultBox.textContent = 'Trust Check will be added in Part 2.';
});
