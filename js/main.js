// Practice 13: accessible form validation and native dialog interactions.
// This project is frontend-only: successful submissions are demonstrations and
// are not sent to a backend.

const orderDialog = document.getElementById('order-dialog');

function getFieldError(field) {
  if (field.validity.valueMissing) {
    return field.type === 'checkbox'
      ? 'Подтвердите согласие, чтобы продолжить.'
      : 'Заполните это поле.';
  }

  if (field.validity.typeMismatch && field.type === 'email') {
    return 'Введите корректный адрес электронной почты.';
  }

  if (field.validity.tooShort) {
    return `Введите не менее ${field.minLength} символов.`;
  }

  if (field.validity.tooLong) {
    return `Используйте не более ${field.maxLength} символов.`;
  }

  if (field.validity.rangeUnderflow) {
    return `Значение должно быть не меньше ${field.min}.`;
  }

  if (field.validity.rangeOverflow) {
    return `Значение должно быть не больше ${field.max}.`;
  }

  return 'Проверьте правильность заполнения поля.';
}

function getDescribedByIds(field) {
  return (field.getAttribute('aria-describedby') || '')
    .split(/\s+/)
    .filter(Boolean);
}

function clearFieldError(field) {
  if (!field.id) return;

  const error = document.getElementById(`${field.id}-error`);
  if (error) error.remove();

  field.removeAttribute('aria-invalid');
  const describedBy = getDescribedByIds(field)
    .filter((id) => id !== `${field.id}-error`);

  if (describedBy.length) {
    field.setAttribute('aria-describedby', describedBy.join(' '));
  } else {
    field.removeAttribute('aria-describedby');
  }
}

function showFieldError(field) {
  if (!field.id) return;

  const errorId = `${field.id}-error`;
  let error = document.getElementById(errorId);

  if (!error) {
    error = document.createElement('p');
    error.id = errorId;
    error.className = 'form-error';
    error.setAttribute('aria-live', 'polite');
    error.setAttribute('aria-atomic', 'true');

    const group = field.closest('.order-form__group') || field.parentElement;
    group.append(error);
  }

  error.textContent = getFieldError(field);
  field.setAttribute('aria-invalid', 'true');

  const describedBy = getDescribedByIds(field);
  if (!describedBy.includes(errorId)) describedBy.push(errorId);
  field.setAttribute('aria-describedby', describedBy.join(' '));
}

function validateForm(form) {
  const fields = Array.from(form.elements).filter((field) => (
    field instanceof HTMLInputElement
    || field instanceof HTMLSelectElement
    || field instanceof HTMLTextAreaElement
  ) && field.type !== 'hidden' && !field.disabled);

  fields.forEach(clearFieldError);
  const invalidFields = fields.filter((field) => !field.checkValidity());
  invalidFields.forEach(showFieldError);

  if (invalidFields.length) {
    invalidFields[0].focus();
    return false;
  }

  return true;
}

function setFormStatus(form, message) {
  const panel = form.parentElement.querySelector('.form-status');
  if (!panel) return;

  panel.textContent = message;
  panel.hidden = false;
}

function attachAccessibleValidation(form) {
  const fields = Array.from(form.elements).filter((field) => (
    field instanceof HTMLInputElement
    || field instanceof HTMLSelectElement
    || field instanceof HTMLTextAreaElement
  ));

  fields.forEach((field) => {
    field.addEventListener('input', () => {
      if (field.getAttribute('aria-invalid') === 'true' && field.checkValidity()) {
        clearFieldError(field);
      }
    });

    field.addEventListener('change', () => {
      if (field.getAttribute('aria-invalid') === 'true' && field.checkValidity()) {
        clearFieldError(field);
      }
    });
  });

  form.addEventListener('reset', () => {
    window.setTimeout(() => {
      fields.forEach(clearFieldError);
      const status = form.parentElement.querySelector('.form-status');
      if (status) {
        status.hidden = true;
        status.textContent = '';
      }
    }, 0);
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const status = form.parentElement.querySelector('.form-status');
    if (status) {
      status.hidden = true;
      status.textContent = '';
    }

    if (!validateForm(form)) return;

    if (form.id === 'order-form' && orderDialog) {
      const successMessage = document.getElementById('success-message');
      if (successMessage) successMessage.hidden = false;
      form.reset();
      orderDialog.close();
      return;
    }

    setFormStatus(form, 'Форма заполнена корректно. Это демонстрационный проект: данные не отправляются на сервер.');
  });
}

document.querySelectorAll('form[data-accessible-validation]').forEach(attachAccessibleValidation);

// Native <dialog>.showModal() provides modal behaviour and contains keyboard focus.
if (orderDialog) {
  const orderButtons = document.querySelectorAll('[data-product].product-card__button');
  const closeDialogButton = document.getElementById('close-order-dialog');
  const cancelDialogButton = document.getElementById('cancel-order-dialog');
  const selectedProductInput = document.getElementById('selected-product');
  const orderForm = document.getElementById('order-form');
  let lastTrigger = null;

  orderButtons.forEach((button) => {
    button.addEventListener('click', () => {
      lastTrigger = button;
      if (selectedProductInput) {
        selectedProductInput.value = button.dataset.product || '';
      }
      orderDialog.showModal();
      document.getElementById('order-topic')?.focus();
    });
  });

  const closeDialog = () => {
    if (orderDialog.open) orderDialog.close();
  };

  closeDialogButton?.addEventListener('click', closeDialog);
  cancelDialogButton?.addEventListener('click', closeDialog);

  orderDialog.addEventListener('close', () => {
    lastTrigger?.focus();
  });
}
