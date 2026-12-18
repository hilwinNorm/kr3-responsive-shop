// Modal form used on the homepage. The code is guarded so this file can
// safely be included on pages that do not contain the dialog.
const orderDialog = document.getElementById('order-dialog');

if (orderDialog) {
  const orderButtons = document.querySelectorAll('[data-product].product-card__button');
  const closeDialogButton = document.getElementById('close-order-dialog');
  const cancelDialogButton = document.getElementById('cancel-order-dialog');
  const selectedProductInput = document.getElementById('selected-product');
  const orderForm = document.getElementById('order-form');
  const successMessage = document.getElementById('success-message');
  let lastTrigger = null;

  orderButtons.forEach((button) => {
    button.addEventListener('click', () => {
      lastTrigger = button;
      if (selectedProductInput) {
        selectedProductInput.value = button.dataset.product || '';
      }
      orderDialog.showModal();
    });
  });

  const closeDialog = () => orderDialog.close();

  closeDialogButton?.addEventListener('click', closeDialog);
  cancelDialogButton?.addEventListener('click', closeDialog);

  orderDialog.addEventListener('close', () => {
    lastTrigger?.focus();
  });

  orderForm?.addEventListener('submit', (event) => {
    // This practice has no backend, so prevent an actual network submission.
    event.preventDefault();

    const fields = Array.from(orderForm.elements).filter((field) => field.willValidate);
    fields.forEach((field) => field.removeAttribute('aria-invalid'));

    if (!orderForm.checkValidity()) {
      fields.forEach((field) => {
        if (!field.checkValidity()) field.setAttribute('aria-invalid', 'true');
      });
      orderForm.reportValidity();
      return;
    }

    if (successMessage) successMessage.hidden = false;
    orderForm.reset();
    closeDialog();
  });
}
