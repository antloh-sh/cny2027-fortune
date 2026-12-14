// ============================================================
// CEREMONY ANIMATION LOGIC
// ============================================================
function startCeremony() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
	goToScreen('screen-result');
	return;
  }

  _ceremonyTimeouts.forEach(clearTimeout);
  _ceremonyTimeouts = [];
  
  document.getElementById('ceremony-img').src = './assets/master-idle.webp';
  document.getElementById('ceremony-img').classList.remove('divining');
  document.getElementById('ceremony-subtitle').textContent = currentLang === 'en' ? "Aligning the stars..." : "正在推演星辰...";
  goToScreen('screen-ceremony');

  _ceremonyTimeouts.push(setTimeout(() => {
	document.getElementById('ceremony-img').src = './assets/master-divining.webp';
	document.getElementById('ceremony-img').classList.add('divining');
	document.getElementById('ceremony-subtitle').textContent = currentLang === 'en' ? "Reading the Four Pillars..." : "正在解析四柱八字...";
  }, 500));

  _ceremonyTimeouts.push(setTimeout(() => {
	document.getElementById('ceremony-subtitle').textContent = currentLang === 'en' ? "Channeling the 2027 Fire Goat energy..." : "正在汇聚 2027 火羊能量...";
  }, 2000));

  _ceremonyTimeouts.push(setTimeout(() => {
	goToScreen('screen-result');
  }, 3500));
}

function skipCeremony() {
  _ceremonyTimeouts.forEach(clearTimeout);
  _ceremonyTimeouts = [];
  goToScreen('screen-result');
}

async function saveFortuneAsPNG() {
  const target = document.getElementById('fortune-card-body');
  if (!target) return;
  const isEn = currentLang === 'en';
  try {
	const canvas = await html2canvas(target, { backgroundColor: '#450a0a', scale: 2, useCORS: true });
	canvas.toBlob((blob) => {
	  if (!blob) { alert(isEn ? "Failed to create image." : "生成图片失败。"); return; }
	  const url = URL.createObjectURL(blob);
	  const a = document.createElement('a');
	  a.href = url;
	  a.download = `2027-fortune-${Date.now()}.png`;
	  a.click();
	  URL.revokeObjectURL(url);
	});
  } catch (err) {
	console.error(err);
	alert(isEn ? "Could not save image. Please try again." : "无法保存图片。请重试。");
  }
}