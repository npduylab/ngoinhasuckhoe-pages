document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.getElementById('navToggle');
  const siteNav = document.getElementById('siteNav');

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = siteNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        siteNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const wellnessForm = document.getElementById('wellnessForm');
  const heightInput = document.getElementById('heightInput');
  const weightInput = document.getElementById('weightInput');
  const activitySelect = document.getElementById('activitySelect');
  const bmiValueEl = document.getElementById('bmiValue');
  const bmiStatusEl = document.getElementById('bmiStatus');
  const waterValueEl = document.getElementById('waterValue');

  function classifyBmiAsia(bmi) {
    if (bmi < 18.5) return 'Thiếu cân';
    if (bmi < 23) return 'Cân nặng bình thường';
    if (bmi < 25) return 'Thừa cân (Tiền béo phì)';
    if (bmi < 30) return 'Béo phì độ I';
    return 'Béo phì độ II';
  }

  function updateCalculation() {
    const heightCm = parseFloat(heightInput.value);
    const weightKg = parseFloat(weightInput.value);
    const mlPerKg = parseFloat(activitySelect.value);

    if (!heightCm || !weightKg || heightCm <= 0 || weightKg <= 0) {
      bmiValueEl.textContent = '--';
      bmiStatusEl.textContent = 'Vui lòng nhập số hợp lệ';
      waterValueEl.textContent = '--';
      return;
    }

    const heightM = heightCm / 100;
    const bmi = weightKg / (heightM * heightM);
    const waterLiters = (weightKg * mlPerKg) / 1000;

    bmiValueEl.textContent = bmi.toFixed(1);
    bmiStatusEl.textContent = classifyBmiAsia(bmi);
    waterValueEl.textContent = `${waterLiters.toFixed(2)} lít/ngày`;
  }

  if (wellnessForm) {
    wellnessForm.addEventListener('submit', (e) => {
      e.preventDefault();
      updateCalculation();
    });
    updateCalculation();
  }

  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
