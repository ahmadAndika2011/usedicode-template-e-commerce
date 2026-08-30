document.addEventListener('DOMContentLoaded', () => {
  // Highlight halus saat hover status badge
  const statusBadge = document.querySelector('.status-badge');
  if (statusBadge) {
    statusBadge.addEventListener('mouseenter', () => {
      statusBadge.style.opacity = '0.85';
    });
    statusBadge.addEventListener('mouseleave', () => {
      statusBadge.style.opacity = '1';
    });
  }
});