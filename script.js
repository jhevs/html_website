
    // Carousel functionality
    let currentSlide = 0;
    const slides = document.querySelectorAll('.carousel-item');
    const indicators = document.querySelectorAll('.carousel-indicator');
    
    function showSlide(n) {
      currentSlide = (n + slides.length) % slides.length;
      document.querySelector('.carousel-inner').style.transform = `translateX(-${currentSlide * 100}%)`;
      
      // Update indicators
      indicators.forEach((indicator, i) => {
        indicator.classList.toggle('active', i === currentSlide);
      });
    }
    
    function moveSlide(n) {
      showSlide(currentSlide + n);
    }
    
    function goToSlide(n) {
      showSlide(n);
    }
    
    // Auto advance slides
    setInterval(() => {
      moveSlide(1);
    }, 5000);
    
    // Search functionality
    function doSearch() {
      const query = document.getElementById('searchInput').value;
      if (query.trim()) {
        alert(`Searching for: ${query}`);
        // In a real implementation, this would redirect to search results
      }
    }

    //SLIDE FUNCTIONALITY AND SCRIPT
    // Categories slider functionality
    document.addEventListener('DOMContentLoaded', function() {
      const slider = document.querySelector('.categories-slider');
      const prevButton = document.querySelector('.slider-nav.prev');
      const nextButton = document.querySelector('.slider-nav.next');
      const categoryCards = document.querySelectorAll('.category-card');
      
      // Set scroll amount based on card width + gap
      const scrollAmount = 176; // 160px card width + 16px gap
      
      // Previous button event listener
      prevButton.addEventListener('click', function() {
        slider.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      });
      
      // Next button event listener
      nextButton.addEventListener('click', function() {
        slider.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      });
      
      // Add click event to each category card
      categoryCards.forEach(card => {
        card.addEventListener('click', function() {
          // Remove active class from all cards
          categoryCards.forEach(c => c.classList.remove('active'));
          
          // Add active class to clicked card
          this.classList.add('active');
          
          // Get category name and alert (you can replace this with your own logic)
          const categoryName = this.querySelector('h4').textContent;
          alert(`Selected category: ${categoryName}`);
        });
      });
      
      // Hide navigation buttons on mobile
      function checkWidth() {
        if (window.innerWidth <= 768) {
          prevButton.style.display = 'none';
          nextButton.style.display = 'none';
        } else {
          prevButton.style.display = 'flex';
          nextButton.style.display = 'flex';
        }
      }
      
      // Initial check
      checkWidth();
      
      // Listen for window resize
      window.addEventListener('resize', checkWidth);
    });

  




    // Footer functionality
document.addEventListener('DOMContentLoaded', function() {
  // Smooth scrolling for information links
  const infoLinks = document.querySelectorAll('.info-links a');
  
  infoLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      // In a real implementation, this would navigate to the respective page
      alert(`Navigating to: ${this.textContent}`);
    });
  });
  
  // Branch card hover effect enhancement
  const branchCards = document.querySelectorAll('.branch-card');
  
  branchCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.2)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
    });
  });
  
    // Simple script to handle social links
    document.addEventListener('DOMContentLoaded', function() {
      console.log("Social links are ready to use");
      
      // Add event listeners to social links for additional functionality
      const socialLinks = document.querySelectorAll('.social-link');
      
      socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
          console.log(`Redirecting to: ${this.href}`);
          // The link will naturally redirect due to the href attribute
        });
      });
    
  
  // Payment method tooltips
  const paymentIcons = document.querySelectorAll('.payment-icon');
  
  paymentIcons.forEach(icon => {
    icon.addEventListener('mouseenter', function() {
      const method = this.querySelector('span').textContent;
      this.setAttribute('title', `We accept ${method}`);
    });
  });
});
});




// Modal functionality - Add this to your script.js
document.addEventListener('DOMContentLoaded', function() {
  const modal = document.getElementById('productModal');
  const modalProductName = document.getElementById('modalProductName');
  const modalImage = document.getElementById('modalImage');
  const modalComponents = document.getElementById('modalComponents');
  const modalDescription = document.getElementById('modalDescription');
  const closeButtons = document.querySelectorAll('#modalCloseTop, #modalCloseBtn');
  
  // Product data
  const products = {
    prometheus: {
      name: "Prometheus",
      image: "assets/images/build_1.jpg",
      components: [
        "AMD Ryzen 5 7500F Processor",
        "NVIDIA RTX 5060 8GB Graphics Card",
        "16GB DDR5 RAM 5200MHz",
        "1TB NVMe SSD Storage",
        "B650 Motherboard",
        "750W 80+ Gold PSU",
        "ATX Mid Tower Case"
      ],
      description: "The Prometheus build delivers exceptional gaming performance at an affordable price point. Perfect for 1080p and 1440p gaming, this system handles the latest titles with ease while maintaining excellent thermals and noise levels. With its future-proof components, the Prometheus offers great upgrade potential down the line."
    },
    aeries: {
      name: "Aeries",
      image: "assets/images/build_2.jpg",
      components: [
        "AMD Ryzen 7 9700X Processor",
        "AMD RX 9070 XT Gaming OC 16GB",
        "32GB DDR5 6000MHz RAM",
        "2TB PCIe 4.0 NVMe SSD",
        "X670E Motherboard",
        "850W 80+ Platinum PSU",
        "Premium AIO Liquid Cooler",
        "Premium Full Tower Case"
      ],
      description: "The Aeries is our flagship high-end build, designed for enthusiasts who demand the absolute best performance. Whether you're gaming at 4K, streaming, or content creation, this system handles everything with ease. With premium components throughout, the Aeries offers exceptional performance, thermals, and aesthetics."
    },
    zeus: {
      name: "Zeus",
      image: "assets/images/build_3.jpg",
      components: [
        "AMD Ryzen 5 5600G Processor",
        "AMD RX 580 8GB Graphics Card",
        "16GB DDR4 3200MHz RAM",
        "500GB NVMe SSD",
        "B550 Motherboard",
        "600W 80+ Bronze PSU",
        "Micro-ATX Case"
      ],
      description: "The Zeus represents our best-selling value proposition, offering solid 1080p gaming performance at an accessible price point. Perfect for entry-level gamers and those on a budget, this system doesn't compromise on quality while keeping costs down. The Zeus is ready to play all popular esports titles and many AAA games at medium to high settings."
    },
    rose: {
      name: "Rose",
      image: "assets/images/build_4.jpg",
      components: [
        "AMD Ryzen 3 3200G Processor",
        "NVIDIA GTX 1050 Ti 4GB",
        "16GB DDR4 2666MHz RAM",
        "1TB SATA SSD",
        "A520 Motherboard",
        "500W 80+ PSU",
        "Compact Micro-ATX Case"
      ],
      description: "The Rose is our most budget-friendly build, designed for those taking their first steps into PC gaming or needing a reliable system for everyday tasks. While modest in specifications, the Rose delivers surprising performance in esports titles and older games, making it the perfect starter system with upgrade potential for the future."
    }
  };
  
  // Function to open modal with product details
  function openModal(productId) {
    const product = products[productId];
    if (!product) return;
    
    // Set modal content
    modalProductName.textContent = product.name;
    modalImage.src = product.image;
    modalImage.alt = product.name;
    
    // Clear previous components
    modalComponents.innerHTML = '';
    
    // Add components
    product.components.forEach(component => {
      const li = document.createElement('li');
      li.className = 'component-item';
      li.innerHTML = `<i class="fas fa-check"></i> ${component}`;
      modalComponents.appendChild(li);
    });
    
    // Set description
    modalDescription.textContent = product.description;
    
    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent scrolling
  }
  
  // Function to close modal
  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = ''; // Re-enable scrolling
  }
  
  // Add event listeners to all "View Details" buttons
  document.querySelectorAll('.btn-secondary').forEach(button => {
    button.addEventListener('click', function() {
      const card = this.closest('.card');
      const productName = card.querySelector('.card-header h3').textContent.toLowerCase();
      openModal(productName);
    });
  });
  
  // Add event listeners to close buttons
  closeButtons.forEach(button => {
    button.addEventListener('click', closeModal);
  });
  
  // Close modal when clicking outside content
  modal.addEventListener('click', function(e) {
    if (e.target === modal) {
      closeModal();
    }
  });
  
  // Close modal with Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
});




// Best Seller Carousel functionality
document.addEventListener('DOMContentLoaded', function() {
  const carousel = document.querySelector('.best-seller-carousel');
  const prevButton = document.querySelector('.best-seller-nav.prev');
  const nextButton = document.querySelector('.best-seller-nav.next');
  const items = document.querySelectorAll('.best-seller-item');
  
  let currentIndex = 0;
  let itemsPerView = calculateItemsPerView();
  let autoScrollInterval;
  
  // Calculate how many items to show based on screen width
  function calculateItemsPerView() {
    if (window.innerWidth >= 1200) return 5;
    if (window.innerWidth >= 992) return 4;
    if (window.innerWidth >= 768) return 3;
    if (window.innerWidth >= 576) return 2;
    return 1;
  }
  
  // Update carousel position
  function updateCarousel() {
    const itemWidth = items[0].offsetWidth + 20; // width + gap
    carousel.scrollTo({
      left: currentIndex * itemWidth,
      behavior: 'smooth'
    });
  }
  
  // Next slide
  function nextSlide() {
    if (currentIndex < items.length - itemsPerView) {
      currentIndex++;
    } else {
      // Loop back to start
      currentIndex = 0;
    }
    updateCarousel();
  }
  
  // Previous slide
  function prevSlide() {
    if (currentIndex > 0) {
      currentIndex--;
    } else {
      // Loop to end
      currentIndex = items.length - itemsPerView;
    }
    updateCarousel();
  }
  
  // Start auto scroll
  function startAutoScroll() {
    autoScrollInterval = setInterval(nextSlide, 5000);
  }
  
  // Stop auto scroll
  function stopAutoScroll() {
    clearInterval(autoScrollInterval);
  }
  
  // Event listeners
  prevButton.addEventListener('click', () => {
    stopAutoScroll();
    prevSlide();
    startAutoScroll();
  });
  
  nextButton.addEventListener('click', () => {
    stopAutoScroll();
    nextSlide();
    startAutoScroll();
  });
  
  // Pause auto scroll on hover
  carousel.addEventListener('mouseenter', stopAutoScroll);
  carousel.addEventListener('mouseleave', startAutoScroll);
  
  // Handle window resize
  window.addEventListener('resize', () => {
    itemsPerView = calculateItemsPerView();
    // Reset to first slide on resize to avoid awkward positioning
    currentIndex = 0;
    updateCarousel();
  });
  
  // Initialize
  startAutoScroll();
  
  // Add to cart functionality for best seller items
  document.querySelectorAll('.best-seller-item .btn-primary').forEach(button => {
    button.addEventListener('click', function(e) {
      e.stopPropagation();
      const productName = this.closest('.best-seller-item').querySelector('h4').textContent;
      
      // Animation effect
      this.innerHTML = '<i class="fas fa-check"></i> Added!';
      this.style.backgroundColor = '#28a745';
      
      setTimeout(() => {
        this.innerHTML = 'Add to Cart';
        this.style.backgroundColor = '';
      }, 1500);
      
      // Add to cart logic would go here
      console.log(`Added ${productName} to cart`);
    });
  });
});




// New Arrivals functionality
document.addEventListener('DOMContentLoaded', function() {
  // Initialize new arrivals animations
  initNewArrivals();
});

function initNewArrivals() {
  // Quick view functionality
  const quickViewButtons = document.querySelectorAll('.quick-view-btn');
  
  quickViewButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      e.stopPropagation();
      // Get product info from the parent item
      const productItem = this.closest('.new-arrival-item');
      const productName = productItem.querySelector('h4').textContent;
      
      // Show quick view modal (you would implement this fully)
      alert(`Quick view for: ${productName}`);
    });
  });
  
  // Add to cart animation
  const addToCartButtons = document.querySelectorAll('.new-arrival-actions .btn-primary');
  
  addToCartButtons.forEach(button => {
    button.addEventListener('click', function() {
      const originalText = this.textContent;
      
      // Animation effect
      this.textContent = 'Added!';
      this.style.backgroundColor = '#22c55e';
      
      setTimeout(() => {
        this.textContent = originalText;
        this.style.backgroundColor = '';
      }, 1500);
    });
  });
}


// Customer Feedback Carousel functionality
document.addEventListener('DOMContentLoaded', function() {
  const carousel = document.querySelector('.feedback-carousel');
  const slides = document.querySelectorAll('.feedback-slide');
  const prevButton = document.querySelector('.feedback-nav.prev');
  const nextButton = document.querySelector('.feedback-nav.next');
  const indicators = document.querySelectorAll('.feedback-indicator');
  
  let currentSlide = 0;
  let autoScrollInterval;
  
  // Update carousel position
  function updateCarousel() {
    carousel.scrollTo({
      left: currentSlide * carousel.offsetWidth,
      behavior: 'smooth'
    });
    
    // Update indicators
    indicators.forEach((indicator, i) => {
      indicator.classList.toggle('active', i === currentSlide);
    });
  }
  
  // Next slide
  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    updateCarousel();
  }
  
  // Previous slide
  function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    updateCarousel();
  }
  
  // Go to specific slide
  function goToSlide(n) {
    currentSlide = n;
    updateCarousel();
  }
  
  // Start auto scroll
  function startAutoScroll() {
    autoScrollInterval = setInterval(nextSlide, 5000);
  }
  
  // Stop auto scroll
  function stopAutoScroll() {
    clearInterval(autoScrollInterval);
  }
  
  // Event listeners
  prevButton.addEventListener('click', () => {
    stopAutoScroll();
    prevSlide();
    startAutoScroll();
  });
  
  nextButton.addEventListener('click', () => {
    stopAutoScroll();
    nextSlide();
    startAutoScroll();
  });
  
  // Indicator click events
  indicators.forEach((indicator, i) => {
    indicator.addEventListener('click', () => {
      stopAutoScroll();
      goToSlide(i);
      startAutoScroll();
    });
  });
  
  // Pause auto scroll on hover
  carousel.addEventListener('mouseenter', stopAutoScroll);
  carousel.addEventListener('mouseleave', startAutoScroll);
  
  // Initialize
  startAutoScroll();
});