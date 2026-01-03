// Modal Toggle Functionality
const symbolBtns = document.querySelectorAll('.symbol-btn');
const modals = document.querySelectorAll('.modal-overlay');
const modalCloses = document.querySelectorAll('.modal-close');

// Open modal when symbol button is clicked
symbolBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    const modalId = btn.getAttribute('data-toggle');
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add('active');
    }
  });
});

// Close modal when close button is clicked
modalCloses.forEach(close => {
  close.addEventListener('click', (e) => {
    const modal = e.target.closest('.modal-overlay');
    if (modal) {
      modal.classList.remove('active');
    }
  });
});

// Close modal when clicking outside the modal content
modals.forEach(modal => {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  });
});

// Escape key to close modal
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    modals.forEach(modal => {
      modal.classList.remove('active');
    });
  }
});

// Project Links
const toDoList = document.getElementById("to-do");
const productList = document.getElementById("product-list");
const threeApplications = document.getElementById("three-applications");
const submit = document.getElementById("submit");

toDoList.addEventListener("click", () => {
  window.location = "../../task 2/index.html";
});

productList.addEventListener("click", () => {
  window.location = "../productFilter/productFilter.html";
});

threeApplications.addEventListener("click", () => {
  window.location = "../../task 3/index.html";
});

submit.addEventListener("click", () => {
  if (!input) {
    alert("Please fill required fields");
  }
  alert("Message Sent Successfully");
});