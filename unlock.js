// unlock.js - Runs on the thank-you page after Razorpay payment
// Sends unlock signal to the extension

(function () {
  const params = new URLSearchParams(window.location.search);
  const paymentStatus = params.get('razorpay_payment_link_status');
  const paymentId = params.get('razorpay_payment_id');

  const statusEl = document.getElementById('status');
  const closeBtn = document.getElementById('closeBtn');

  function showPaid() {
    if (statusEl) {
      statusEl.className = 'status paid';
      statusEl.textContent = '✓ Pro unlocked! You can close this page.';
    }
    if (closeBtn) closeBtn.style.display = 'inline-block';
  }

  function showPending() {
    if (statusEl) {
      statusEl.className = 'status pending';
      statusEl.textContent = 'Payment not detected. If you paid, please contact support.';
    }
    if (closeBtn) closeBtn.style.display = 'inline-block';
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', () => window.close());
  }

  // Only unlock if payment was successful
  if (paymentStatus === 'paid' && paymentId) {
    // Send message to extension
    chrome.runtime.sendMessage('kenedfjooiocmjnmlhbkhlpcdofndlel', {
      type: 'UNLOCK_PRO',
      paymentStatus: 'paid',
      paymentId: paymentId
    }, (response) => {
      if (response && response.success) {
        showPaid();
      } else {
        showPending();
      }
    });
  } else {
    showPending();
  }
})();
