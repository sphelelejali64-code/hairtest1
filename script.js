


  // Open image in modal
  function openImageModal(src) {
    const modal = document.getElementById('imgModal');
    const modalImg = modal.querySelector('img');
    modal.style.display = 'flex';
    modalImg.src = src;
  }
  document.getElementById('imgModal').addEventListener('click', () => {
    document.getElementById('imgModal').style.display = 'none';
  });

  // Handle form submit
  document.getElementById('orderForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent default
    this.submit(); // Submit form
    document.getElementById('thankYouMessage').style.display = 'block';
  });

  // Update main image
  function updateImage(imageId, newSrc) {
    document.getElementById(imageId).src = newSrc;
  }

  // Handle dropdown change for all selectors
  document.querySelectorAll('.size-selector').forEach(select => {
    select.addEventListener('change', function() {
      const selectedOption = this.options[this.selectedIndex];
      const newPrice = selectedOption.getAttribute('data-price');
      const newImage = selectedOption.getAttribute('data-image');

      const priceSpanId = this.getAttribute('data-price-span');
      const imageSpanId = this.getAttribute('data-image-span');

      // Update price
      document.getElementById(priceSpanId).textContent = `R${newPrice}`;
      // Update main image
      if (imageSpanId) {
        document.getElementById(imageSpanId).src = newImage;
      }
    });
  });

  // Slider autoplay
  const slider = document.getElementById('slider');
  const totalImages = slider.children.length;
  let slideIndex = 0;

  function moveToNextSlide() {
    slideIndex = (slideIndex + 1) % totalImages;
    slider.style.transform = `translateX(-${slideIndex * 300}px)`;
  }
  setInterval(moveToNextSlide, 3000);


// Select all images inside the slider
const images = document.querySelectorAll('.sliding-section .slides img');

images.forEach((img) => {
  img.addEventListener('mouseenter', () => {
    // Stop the sliding animation
    document.querySelector('.slides').style.animationPlayState = 'paused';
    // Add zoom class
    img.classList.add('zoomed');
  });

  img.addEventListener('mouseleave', () => {
    // Resume the sliding animation
    document.querySelector('.slides').style.animationPlayState = 'running';
    // Remove zoom class
    img.classList.remove('zoomed');
  });
});



  
