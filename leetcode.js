(() => {
  const status = document.getElementById('leetcode-status');
  const metrics = document.getElementById('leetcode-metrics');
  async function loadProgress() {
    try {
      const response = await fetch('/api/leetcode');
      if (!response.ok) throw new Error('Statistics unavailable');
      const stats = await response.json();
      for (const key of ['total', 'easy', 'medium', 'hard']) {
        if (!Number.isSafeInteger(stats[key]) || stats[key] < 0) throw new Error('Invalid statistics');
        document.getElementById(`leetcode-${key}`).textContent = stats[key].toLocaleString();
      }
      metrics.hidden = false;
      status.textContent = 'Public profile · refreshed periodically';
    } catch {
      status.textContent = 'Statistics are temporarily unavailable. View the profile for the latest progress.';
    }
  }
  loadProgress();
})();
