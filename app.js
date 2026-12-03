const STORAGE_KEY = 'interncheck';
const FREE_DOMAINS = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com', 'rediffmail.com', 'protonmail.com'];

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

function saveRecords(list) {
  const trimmed = list.slice(0, 50);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
}

function getBadgeClass(risk) {
  if (risk === 'High Risk') return 'badge badge-high';
  if (risk === 'Medium Risk') return 'badge badge-medium';
  return 'badge badge-low';
}

function analyseTrust(data) {
  const email = data.senderEmail.trim().toLowerCase();
  const domain = email.includes('@') ? email.split('@')[1] : '';
  const localPart = email.includes('@') ? email.split('@')[0] : email;
  const isFreeDomain = FREE_DOMAINS.includes(domain);
  const hasNumbersInEmail = /\d/.test(localPart);
  const detailsLower = (data.offerDetails || '').toLowerCase();
  const hasUrgency = /urgent|pay now|pay today|limited seats|immediately/.test(detailsLower);
  const fee = data.feeStatus === 'amount' ? Number(data.feeAmount || 0) : 0;

  const suspicious = [];
  const legitimate = [];

  if (!domain || isFreeDomain) {
    suspicious.push(`Sender uses a free or unverified email (${domain || 'no domain'}).`);
  } else {
    legitimate.push(`Sender uses a company domain (${domain}).`);
  }

  if (hasNumbersInEmail) {
    suspicious.push('Sender email contains numbers, which is common in fake offers.');
  }

  if (fee > 0) {
    suspicious.push(`They asked for a fee of ₹${fee}. Real internships do not charge students.`);
  } else if (data.feeStatus === 'zero') {
    legitimate.push('No fee is requested.');
  }

  if (hasUrgency) {
    suspicious.push('Message uses urgent pressure to make you act fast.');
  }

  if (data.orgDetails.trim()) {
    legitimate.push(`Organisation provided: ${data.orgDetails.trim()}.`);
  } else {
    suspicious.push('No organisation name or address provided.');
  }

  let risk = 'Medium Risk';
  let headline = '';
  let advice = '';

  if (fee > 0 || (isFreeDomain && hasNumbersInEmail) || (isFreeDomain && hasUrgency)) {
    risk = 'High Risk';
    headline = 'High Risk: This might be a scam.';
    advice = 'Carefully verify further with your college tutors or seniors before replying or paying.';
  } else if (!isFreeDomain && domain && fee === 0 && data.orgDetails.trim()) {
    risk = 'Low Risk';
    const companyName = data.orgDetails.trim();
    headline = `Low Risk: This is from a trusted source (${companyName}).`;
    advice = 'The sender domain and company details look legitimate.';
  } else {
    risk = 'Medium Risk';
    headline = 'Medium Risk: Be extra careful when applying.';
    advice = 'Add more details to InternCheck if they ask for money or fees later.';
  }

  const reasons = risk === 'Low Risk' ? legitimate : suspicious;
  return {
    risk,
    headline,
    advice,
    reasons,
    summaryReason: reasons.join(' ')
  };
}

function analyseCareerValue(data, trustRisk) {
  const skills = data.skillsOffered.trim();
  const cert = data.certificateType;
  let valueLabel = 'Medium Career Value';
  let valueNote = 'Check if the skills match your placement goals.';

  if (trustRisk === 'High Risk' || cert === 'paid-training') {
    valueLabel = 'Low Career Value';
    valueNote = 'Paid training certificates and unverified offers rarely help in placements.';
  } else if (cert === 'company' && skills) {
    valueLabel = 'Good Career Value';
    valueNote = `Real work experience in ${skills} with a company certificate is useful for placements.`;
  } else if (skills) {
    valueLabel = 'Medium Career Value';
    valueNote = `Skills (${skills}) are useful, but confirm if you will do real project work.`;
  }

  return { valueLabel, valueNote };
}

function analyseExperience(data, trustRisk) {
  const exp = data.studentExperience.trim().toLowerCase();
  if (trustRisk === 'High Risk') {
    return 'Experience Check: Unverified. Ask seniors who completed this internship before trusting any promised benefits.';
  }
  if (/stipend|mentor|senior|review|real project/.test(exp)) {
    return 'Experience Check: Positive signs (mentions stipend, mentorship, or real project work).';
  }
  return 'Experience Check: No student reviews or clear benefits listed yet. Ask past interns if possible.';
}

function renderResult(analysis, career, experienceNote) {
  const box = document.getElementById('result-box');
  box.hidden = false;
  box.className =
    analysis.risk === 'High Risk'
      ? 'result-high'
      : analysis.risk === 'Medium Risk'
      ? 'result-medium'
      : 'result-low';

  const itemsHtml = analysis.reasons.map((r) => `<li>${r}</li>`).join('');
  box.innerHTML = `
    <strong>${analysis.headline}</strong>
    <p>${analysis.advice}</p>
    <ul>${itemsHtml}</ul>
    <p style="margin-top:8px;"><strong>Career Value: ${career.valueLabel}</strong> — ${career.valueNote}</p>
    <p style="margin-top:6px;"><strong>${experienceNote}</strong></p>
  `;
}

function renderRecords(list) {
  const tbody = document.getElementById('records-body');
  tbody.innerHTML = '';

  list.forEach((rec) => {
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
        <strong>Contact person:</strong> ${rec.contactPerson || 'Not provided'}<br>
        <button type="button" class="update-btn" data-id="${rec.id}" style="margin-top:8px;">Update fee or details</button>
      </td>
    `;

    row.addEventListener('click', () => {
      detailRow.hidden = !detailRow.hidden;
    });

    detailRow.querySelector('.update-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      loadRecordIntoForm(rec);
    });

    tbody.appendChild(row);
    tbody.appendChild(detailRow);
  });
}

handleResetHook();
let records = loadRecords();
let editingId = null;
renderRecords(records);

function loadRecordIntoForm(rec) {
  editingId = rec.id;
  document.getElementById('sender-email').value = rec.senderEmail === '(not entered)' ? '' : rec.senderEmail;
  document.getElementById('received-email').value = rec.receivedEmail === '(not entered)' ? '' : rec.receivedEmail;
  document.getElementById('phone-number').value = rec.phone || '';
  document.getElementById('org-details').value = rec.orgDetails || '';
  document.getElementById('contact-person').value = rec.contactPerson || '';
  document.getElementById('fee-status').value = rec.feeStatus || 'not-included';
  document.getElementById('fee-amount-wrap').hidden = (rec.feeStatus || 'not-included') !== 'amount';
  document.getElementById('fee-amount').value = rec.feeAmount || '';
  document.getElementById('check-btn').textContent = 'Update Check';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.getElementById('fee-status').addEventListener('change', (e) => {
  const wrap = document.getElementById('fee-amount-wrap');
  wrap.hidden = e.target.value !== 'amount';
});

document.getElementById('check-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const senderEmail = document.getElementById('sender-email').value.trim();
  const receivedEmail = document.getElementById('received-email').value.trim();
  const phone = document.getElementById('phone-number').value.trim();
  const orgDetails = document.getElementById('org-details').value.trim();
  const contactPerson = document.getElementById('contact-person').value.trim();
  const feeStatus = document.getElementById('fee-status').value;
  const feeAmount = document.getElementById('fee-amount').value;
  const skillsOffered = document.getElementById('skills-offered').value.trim();
  const certificateType = document.getElementById('certificate-type').value;
  const studentExperience = document.getElementById('student-experience').value.trim();
  const offerDetails = document.getElementById('offer-details').value.trim();

  if (!senderEmail && !offerDetails) {
    const box = document.getElementById('result-box');
    box.hidden = false;
    box.className = 'result-medium';
    box.innerHTML = '<strong>Please include the sender email or internship details first to check it.</strong>';
    return;
  }

  const data = {
    senderEmail,
    receivedEmail,
    phone,
    orgDetails,
    contactPerson,
    feeStatus,
    feeAmount,
    skillsOffered,
    certificateType,
    studentExperience,
    offerDetails
  };

  const analysis = analyseTrust(data);
  const career = analyseCareerValue(data, analysis.risk);
  const experienceNote = analyseExperience(data, analysis.risk);
  renderResult(analysis, career, experienceNote);

  const newRecord = {
    id: editingId || Date.now(),
    senderEmail: senderEmail || '(not entered)',
    receivedEmail: receivedEmail || '(not entered)',
    phone,
    orgDetails,
    contactPerson,
    feeStatus,
    feeAmount: feeStatus === 'amount' ? Number(feeAmount || 0) : 0,
    risk: analysis.risk,
    reason: analysis.summaryReason
  };

  if (editingId) {
    records = records.map((r) => (r.id === editingId ? newRecord : r));
    editingId = null;
    document.getElementById('check-btn').textContent = 'Check';
  } else {
    records.unshift(newRecord);
  }
  records = records.slice(0, 50);
  saveRecords(records);
  renderRecords(records);
});
