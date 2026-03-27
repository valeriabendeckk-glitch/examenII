var app = new Framework7({
  root: '#app',
  name: 'Food Order',
  theme: 'md',
  panel: {
    swipe: 'left',
  },
});

if (document.querySelector('.recommend-swiper')) {
  app.swiper.create('.recommend-swiper', {
    slidesPerView: 1.08,
    spaceBetween: 12,
    breakpoints: {
      600: {
        slidesPerView: 1.65,
        spaceBetween: 14,
      },
      1024: {
        slidesPerView: 2.2,
        spaceBetween: 16,
      },
    },
  });
}

// Add button: toggle to checkmark then reset
document.addEventListener('click', function (e) {
  var btn = e.target.closest('.add-btn');
  if (!btn) return;

  var icon = btn.querySelector('i');
  if (!icon || btn.dataset.busy) return;

  btn.dataset.busy = '1';
  icon.textContent = 'check';
  btn.style.backgroundColor = '#4caf50';

  app.toast
    .create({
      text: 'Added to cart!',
      position: 'bottom',
      closeTimeout: 2000,
    })
    .open();

  setTimeout(function () {
    icon.textContent = 'add';
    btn.style.backgroundColor = '';
    delete btn.dataset.busy;
  }, 2000);
});

// Order Now button
document.addEventListener('click', function (e) {
  if (e.target.closest('.order-btn')) {
    app.dialog.alert('Pizza promotion applied!', 'Order Now');
  }
});

// Coming soon buttons
document.addEventListener('click', function (e) {
  if (e.target.closest('.coming-soon')) {
    app.toast
      .create({
        text: 'This feature is coming soon!',
        position: 'bottom',
        closeTimeout: 2000,
      })
      .open();
  }
});
