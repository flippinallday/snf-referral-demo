const referrals = [
  { id: 1, patient: 'Maria Santos', hospital: 'St. Mary’s - 4 West', payer: 'Medicare', need: 'Short-term rehab', date: '2026-05-05', status: 'Reviewing', notes: 'Hip replacement, PT recommends 14-day skilled stay. Family prefers private room.' },
  { id: 2, patient: 'James Walker', hospital: 'County General', payer: 'Medicare Advantage', need: 'Wound care', date: '2026-05-04', status: 'Accepted', notes: 'Stage III wound, daily dressing changes, IV antibiotics through Friday.' },
  { id: 3, patient: 'Evelyn Chen', hospital: 'Ortho Partners', payer: 'Medicare', need: 'Stroke recovery', date: '2026-05-06', status: 'Reviewing', notes: 'Needs speech therapy and transfer assist. Clinical packet uploaded.' }
];

const list = document.querySelector('#referralList');
const filter = document.querySelector('#filterStatus');
const form = document.querySelector('#new-referral');
const addSample = document.querySelector('#addSample');

function render() {
  const visible = referrals.filter(r => filter.value === 'all' || r.status === filter.value);
  list.innerHTML = visible.map(r => `
    <article class="referral-card">
      <div>
        <h3>${r.patient}</h3>
        <p><strong>${r.hospital}</strong> • target admit ${r.date || 'today'}</p>
        <p>${r.notes}</p>
        <div class="tags"><span class="tag">${r.payer}</span><span class="tag">${r.need}</span></div>
        <div class="actions">
          <button onclick="setStatus(${r.id}, 'Accepted')">Accept</button>
          <button class="secondary" onclick="setStatus(${r.id}, 'Reviewing')">Review</button>
          <button class="secondary" onclick="setStatus(${r.id}, 'Declined')">Decline</button>
        </div>
      </div>
      <span class="status ${r.status}">${r.status}</span>
    </article>
  `).join('') || '<p class="empty">No referrals match this filter.</p>';

  const open = referrals.filter(r => r.status === 'Reviewing').length;
  const medicare = Math.round((referrals.filter(r => r.payer.includes('Medicare')).length / referrals.length) * 100);
  document.querySelector('#metricOpen').textContent = open;
  document.querySelector('#metricMedicare').textContent = `${medicare}%`;
}

window.setStatus = (id, status) => {
  const item = referrals.find(r => r.id === id);
  if (item) item.status = status;
  render();
};

form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  referrals.unshift({
    id: Date.now(),
    patient: data.get('patient'),
    hospital: data.get('hospital'),
    payer: data.get('payer'),
    need: data.get('need'),
    date: data.get('date') || new Date().toISOString().slice(0, 10),
    status: 'Reviewing',
    notes: data.get('notes') || 'New referral submitted from hospital portal.'
  });
  form.reset();
  render();
});

addSample.addEventListener('click', () => {
  referrals.unshift({ id: Date.now(), patient: 'Robert King', hospital: 'Mercy Hospital - ED', payer: 'Medicare', need: 'Cardiac/pulmonary', date: '2026-05-04', status: 'Reviewing', notes: 'CHF exacerbation stabilized. Needs skilled nursing, med reconciliation, and therapy eval.' });
  render();
});

filter.addEventListener('change', render);
render();
