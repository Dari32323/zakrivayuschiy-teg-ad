// Логика модального окна
const saveButton = document.querySelector('.save-button');
const modal = document.querySelector('.modal');
const closeBtn = document.querySelector('.modal__close-btn');

if (saveButton && modal) {
  saveButton.addEventListener('click', () => {
    modal.showModal();
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modal.close();
    });
  }
}// Логика модального окна
const saveButton = document.querySelector('.save-button');
const modal = document.querySelector('.modal');
const closeBtn = document.querySelector('.modal__close-btn');

if (saveButton && modal) {
  saveButton.addEventListener('click', () => {
    modal.showModal();
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modal.close();
    });
  }
}