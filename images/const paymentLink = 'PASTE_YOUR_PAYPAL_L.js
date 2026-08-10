const paymentLink = 'PASTE_YOUR_PAYPAL_LINK_HERE'; // e.g. https://www.paypal.me/YourUser OR https://www.paypal.com/cgi-bin/webscr?cmd=_xclick&business=you@domain.com

payBtn.addEventListener('click', ()=> {
  const amount = payBtn.dataset.amount;
  if(!amount) return alert('Please select a payable plan.');

  let url;
  try {
    // paypal.me style
    if(paymentLink.includes('paypal.me')) {
      // ensure no trailing slash
      url = paymentLink.replace(/\/+$/, '') + '/' + encodeURIComponent(amount);
    } else {
      // generic PayPal URL — append query params
      url = new URL(paymentLink);
      url.searchParams.set('amount', amount);
      url.searchParams.set('item_name', payBtn.dataset.plan || 'Course');
      // optionally set currency: url.searchParams.set('currency_code', 'USD');
      url = url.toString();
    }
    window.open(url, '_blank');
  } catch (err) {
    console.error(err);
    alert('Unable to open payment link. Please contact support.');
  }
});