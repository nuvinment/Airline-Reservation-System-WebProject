
let currentSection = "home"
let selectedFlight = null
const searchResults = []

// samples 
const flightData = {
  "NYC-LAX": [
    {
      id: 1,
      airline: "SkyWings",
      flight: "SW101",
      departure: "08:00",
      arrival: "11:30",
      duration: "5h 30m",
      price: 89000,
      class: "economy",
    },
    {
      id: 2,
      airline: "SkyWings",
      flight: "SW201",
      departure: "14:00",
      arrival: "17:30",
      duration: "5h 30m",
      price: 109000,
      class: "economy",
    },
    {
      id: 3,
      airline: "SkyWings",
      flight: "SW301",
      departure: "20:00",
      arrival: "23:30",
      duration: "5h 30m",
      price: 84990,
      class: "economy",
    },
  ],
  "LAX-NYC": [
    {
      id: 4,
      airline: "SkyWings",
      flight: "SW102",
      departure: "09:00",
      arrival: "17:30",
      duration: "5h 30m",
      price: 104900,
      class: "economy",
    },
    {
      id: 5,
      airline: "SkyWings",
      flight: "SW202",
      departure: "15:00",
      arrival: "23:30",
      duration: "5h 30m",
      price: 119000,
      class: "economy",
    },
    {
      id: 6,
      airline: "SkyWings",
      flight: "SW302",
      departure: "21:00",
      arrival: "05:30+1",
      duration: "5h 30m",
      price: 89000,
      class: "economy",
    },
  ],
  "NYC-CHI": [
    {
      id: 7,
      airline: "SkyWings",
      flight: "SW401",
      departure: "10:00",
      arrival: "12:00",
      duration: "2h 00m",
      price: 73500,
      class: "economy",
    },
    {
      id: 8,
      airline: "SkyWings",
      flight: "SW501",
      departure: "16:00",
      arrival: "18:00",
      duration: "2h 00m",
      price: 75900,
      class: "economy",
    },
  ],
  "CHI-NYC": [
    {
      id: 9,
      airline: "SkyWings",
      flight: "SW402",
      departure: "11:00",
      arrival: "14:00",
      duration: "2h 00m",
      price: 68000,
      class: "economy",
    },
    {
      id: 10,
      airline: "SkyWings",
      flight: "SW502",
      departure: "17:00",
      arrival: "20:00",
      duration: "2h 00m",
      price: 73000,
      class: "economy",
    },
  ],
}

//mile data
const milesData = {
  "NYC-LAX": 2475,
  "LAX-NYC": 2475,
  "NYC-CHI": 733,
  "CHI-NYC": 733,
  "NYC-MIA": 1092,
  "MIA-NYC": 1092,
  "LAX-CHI": 1745,
  "CHI-LAX": 1745,
}

// DOM Content Loaded
document.addEventListener("DOMContentLoaded", () => {
  initializeApp()
})

function initializeApp() {
  setupNavigation()
  setupMobileMenu()
  setupRewardsCalculator() // Only relevant for fly-smiles.html
  setMinDate() // Only relevant for home.html (flight search)
  setupFlightSearch() // Only relevant for home.html (flight search)
  setupNewsletterForm() // Only relevant for home.html
  setupOfferButtons() // Only relevant for home.html
  setupNewsInteractions() // Only relevant for home.html
  setupScrollAnimations() // General animations
  addAnimationStyles() // General animation styles
  enhanceUserExperience() // General UX enhancements
  rotateSeasonalOffers() // Only relevant for home.html
  handlePageSpecificContent() // New function to manage section display
  closeBookingModal()


  // checks if current path includes plan-book html
  if (window.location.pathname.includes("plan-book.html")) {
    loadFlightResultsAndBookingForm();
  }
}

// Navigation Setup
function setupNavigation() {
  const navLinks = document.querySelectorAll(".nav-link")

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      // Prevent default anchor behavior if it's an internal link within the same page
      const targetHref = this.getAttribute("href")
      const currentPath = window.location.pathname.split("/").pop()
      const targetPath = targetHref.split("#")[0].split("/").pop()

      if (targetPath === currentPath || targetPath === "") { // Internal link on same page
        e.preventDefault()
        const targetSectionId = this.getAttribute("data-section")
        // For single-page sections, we would call showSection(targetSectionId)
        // But since we are navigating to different HTML files, we just let the browser handle it
        // The active class will be set by handlePageSpecificContent on load
      }

      // Update active nav link (this will be handled by handlePageSpecificContent on page load)
      navLinks.forEach((l) => l.classList.remove("active"))
      this.classList.add("active")

      // Close mobile menu if open
      const navMenu = document.querySelector(".nav-menu")
      navMenu.classList.remove("active")
      document.querySelector(".hamburger").classList.remove("active")
    })
  })
}

// This function will determine which section should be active based on the current page
function handlePageSpecificContent() {
  const path = window.location.pathname.split("/").pop()
  let sectionToActivate = "home" // Default

  if (path === "plan-book.html") {
    sectionToActivate = "plan-book"
  } else if (path === "experience.html") {
    sectionToActivate = "experience"
  } else if (path === "fly-smiles.html") {
    sectionToActivate = "fly-smiles"
  }

  // Hide all sections first
  const sections = document.querySelectorAll(".section")
  sections.forEach((section) => {
    section.classList.remove("active")
  })

  // Activate the relevant section for the current page
  const targetSection = document.getElementById(sectionToActivate)
  if (targetSection) {
    targetSection.classList.add("active")
    currentSection = sectionToActivate
  }

  // Set active class on navigation link
  const navLinks = document.querySelectorAll(".nav-link")
  navLinks.forEach((link) => {
    if (link.getAttribute("data-section") === sectionToActivate) {
      link.classList.add("active")
    } else {
      link.classList.remove("active")
    }
  })
}


// Mobile Menu Setup
function setupMobileMenu() {
  const hamburger = document.querySelector(".hamburger")
  const navMenu = document.querySelector(".nav-menu")

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active")
    navMenu.classList.toggle("active")
  })
}

// Flight Search Setup (only present on home.html)
function setupFlightSearch() {
  const searchForm = document.getElementById("flight-search-form")
  const tripTypeInputs = document.querySelectorAll('input[name="trip"]')
  const returnDateField = document.getElementById("return-date-field")

  if (searchForm) { // Ensure elements exist on the current page
    // Handle trip type change
    tripTypeInputs.forEach((input) => {
      input.addEventListener("change", function () {
        if (this.value === "one-way") {
          returnDateField.style.display = "none"
          document.getElementById("return-date").required = false
        } else {
          returnDateField.style.display = "block"
          document.getElementById("return-date").required = true
        }
      })
    })

    // Handle form submission
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault()
      searchFlights()
    })
  }
}

function setMinDate() {
  const departureDateInput = document.getElementById("departure-date")
  const returnDateInput = document.getElementById("return-date")

  if (departureDateInput && returnDateInput) { // Ensure elements exist
    const today = new Date().toISOString().split("T")[0]
    departureDateInput.min = today
    returnDateInput.min = today

    // Update return date min when departure date changes
    departureDateInput.addEventListener("change", function () {
      returnDateInput.min = this.value
    })
  }
}

function searchFlights() {
  const fromCity = document.getElementById("from-city").value
  const toCity = document.getElementById("to-city").value
  const departureDate = document.getElementById("departure-date").value
  const returnDate = document.getElementById("return-date").value
  const passengers = document.getElementById("passengers").value
  const flightClass = document.getElementById("class").value
  const tripType = document.querySelector('input[name="trip"]:checked').value

  // Validation
  if (!fromCity || !toCity || !departureDate) {
    showMessage("Please fill in all required fields.", "error")
    return
  }

  if (fromCity === toCity) {
    showMessage("Departure and destination cities cannot be the same.", "error")
    return
  }

  if (tripType === "round-trip" && !returnDate) {
    showMessage("Please select a return date for round trip.", "error")
    return
  }

  // Show loading
  const searchBtn = document.querySelector(".search-btn")
  const originalText = searchBtn.innerHTML
  searchBtn.innerHTML = '<div class="loading"></div> Searching...'
  searchBtn.disabled = true

  //popup
function showPopupMessage(message) {
  const popup = document.getElementById("popup-message");
  const popupText = document.getElementById("popup-text");
  popupText.textContent = message;
  popup.classList.remove("hidden");
}

function closePopup() {
  document.getElementById("popup-message").classList.add("hidden");
}

document.addEventListener("DOMContentLoaded", function () {  //close pop up button ok button
  const okButton = document.querySelector(".ok-btn");
  if (okButton) {
    okButton.addEventListener("click", closePopup);
  }
});

  // Simulate API call delay
  setTimeout(() => {
    const route = `${fromCity}-${toCity}`
    const flights = flightData[route] || []

    if (flights.length === 0) {
      showPopupMessage("No flights found for this route. Please try different cities.", "error")
    } else {
      // Store search parameters in session storage to pass to plan-book.html
      sessionStorage.setItem('flightSearchParams', JSON.stringify({ fromCity, toCity, departureDate, returnDate, passengers, flightClass, tripType }));
      sessionStorage.setItem('foundFlights', JSON.stringify(flights));

      // Redirect to plan-book.html
      window.location.href = 'plan-book.html';
    }

    // Reset button (this part might not be reached if redirect happens quickly)
    searchBtn.innerHTML = originalText
    searchBtn.disabled = false
  }, 2000)
}

// This function will be called on plan-book.html
function loadFlightResultsAndBookingForm() {
  const flightSearchParams = JSON.parse(sessionStorage.getItem('flightSearchParams'));
  const foundFlights = JSON.parse(sessionStorage.getItem('foundFlights'));

  if (flightSearchParams && foundFlights && document.getElementById("plan-book")) {
    displayFlightResults(foundFlights, flightSearchParams);
    // Clear session storage after use (optional, depends on if you want to persist results)
    // sessionStorage.removeItem('flightSearchParams');
    // sessionStorage.removeItem('foundFlights');
  }
}


function displayFlightResults(flights, searchParams) {
  const resultsContainer = document.getElementById("flight-results")
  const flightsList = document.getElementById("flights-list")

  if (!resultsContainer || !flightsList) return; // Ensure elements exist on this page

  // Apply class filter and price multiplier
  const classMultipliers = {
    economy: 1,
    premium: 1.5,
    business: 2.5,
    first: 4,
  }

  const multiplier = classMultipliers[searchParams.flightClass]
  const filteredFlights = flights.map((flight) => ({
    ...flight,
    price: Math.round(flight.price * multiplier),
    class: searchParams.flightClass,
  }))

  let flightsHTML = "";
  filteredFlights.forEach((flight) => {
    const formattedPrice = flight.price.toLocaleString();

    flightsHTML += `
      <div class="flight-card">
          <div class="flight-info">
              <div class="flight-route">
                  <div class="flight-time">${flight.departure}</div>
                  <div class="flight-city">${searchParams.fromCity}</div>
              </div>
              <div class="flight-duration">
                  <i class="fas fa-plane"></i>
                  <div>${flight.duration}</div>
                  <div>Direct</div>
              </div>
              <div class="flight-route">
                  <div class="flight-time">${flight.arrival}</div>
                  <div class="flight-city">${searchParams.toCity}</div>
              </div>
              <div class="flight-price">
                  <div class="price">LKR ${formattedPrice}</div>
                  <button class="select-flight" onclick="selectFlight(${flight.id}, ${flight.price}, '${searchParams.flightClass}', ${searchParams.passengers})">
                      Select Flight
                  </button>
              </div>
          </div>
      </div>
    `;
  });

  flightsList.innerHTML = flightsHTML
  resultsContainer.style.display = "block"

  // Scroll to results
  resultsContainer.scrollIntoView({ behavior: "smooth" })
}

function selectFlight(flightId, price, flightClass, passengers) {
  selectedFlight = { id: flightId, price, class: flightClass, passengers: Number.parseInt(passengers) }
  showBookingForm()
}

function showBookingForm() {
  const bookingForm = document.getElementById("booking-form")
  const passengerDetails = document.getElementById("passenger-details")
  const totalPrice = document.getElementById("total-price")

  if (!bookingForm || !passengerDetails || !totalPrice) return; // Ensure elements exist

  // Generate passenger input fields
  let passengerHTML = ""
  for (let i = 1; i <= selectedFlight.passengers; i++) {
    passengerHTML += `
            <div class="passenger-info">
                <h4>Passenger ${i}</h4>
                <div class="form-row">
                    <input type="text" placeholder="First Name" required>
                    <input type="text" placeholder="Last Name" required>
                </div>
                <div class="form-row">
                    <input type="date" placeholder="Date of Birth" required>
                    <select required>
                        <option value="">Gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                    </select>
                </div>
            </div>
        `
  }

  passengerDetails.innerHTML = passengerHTML

  // Calculate total price
  const total = selectedFlight.price * selectedFlight.passengers
  totalPrice.textContent = total

  bookingForm.style.display = "block"
  bookingForm.scrollIntoView({ behavior: "smooth" })

   // Setup booking form submission
  const form = document.getElementById("passenger-form")
  if (form) {
    form.onsubmit = (e) => {
      e.preventDefault()
      processBooking()
    }
  }
}

function processBooking() {
  const bookBtn = document.querySelector(".book-btn")
  if (!bookBtn) return

  const originalText = bookBtn.textContent

  bookBtn.innerHTML = '<div class="loading"></div> Processing...'
  bookBtn.disabled = true

  // Simulate booking process
  setTimeout(() => {
    const bookingId = "SL" + Math.random().toString(36).substr(2, 9).toUpperCase()
    showBookingConfirmation(bookingId)

    // Reset form
    const passengerForm = document.getElementById("passenger-form")
    const bookingForm = document.getElementById("booking-form")
    const flightResults = document.getElementById("flight-results")

    if (passengerForm) passengerForm.reset()
    if (bookingForm) bookingForm.style.display = "none"
    if (flightResults) flightResults.style.display = "none"

    // Reset button
    bookBtn.textContent = originalText
    bookBtn.disabled = false
  }, 3000)
}

// Booking Modal Setup
function setupBookingModal() {
  const modal = document.getElementById("booking-modal")
  const closeBtn = document.querySelector(".close")

  if (closeBtn) {
    closeBtn.onclick = () => {
      closeBookingModal()
    }
  }

  if (modal) {
    window.onclick = (event) => {
      if (event.target == modal) {
        closeBookingModal()
      }
    }
  }
}

function showBookingConfirmation(bookingId) {
  const modal = document.getElementById("booking-modal")
  const bookingIdDisplay = document.getElementById("booking-id-display")

  if (bookingIdDisplay) bookingIdDisplay.textContent = bookingId
  if (modal) modal.style.display = "block"

  // Add celebration animation
  createConfetti()
}

function closeBookingModal() {
  const modal = document.getElementById("booking-modal")
  if (modal) modal.style.display = "none"
}

function createConfetti() {
  // Simple confetti effect
  for (let i = 0; i < 50; i++) {
    const confetti = document.createElement("div")
    confetti.className = "confetti"
    confetti.style.left = Math.random() * 100 + "vw"
    confetti.style.animationDelay = Math.random() * 3 + "s"
    confetti.style.backgroundColor = ["#667eea", "#764ba2", "#28a745", "#ffd700"][Math.floor(Math.random() * 4)]
    document.body.appendChild(confetti)

    setTimeout(() => {
      confetti.remove()
    }, 3000)
  }
}


// Rewards Calculator Setup (only present on fly-smiles.html)
function setupRewardsCalculator() {
  const calculateBtn = document.getElementById("calculate-miles")

  if (calculateBtn) { // Ensure element exists on the current page
    calculateBtn.addEventListener("click", () => {
      calculateMiles()
    })
  }
}

function calculateMiles() {
  const fromCity = document.getElementById("calc-from").value
  const toCity = document.getElementById("calc-to").value
  const resultDiv = document.getElementById("miles-result")

  if (!resultDiv) return; // Ensure element exists

  if (!fromCity || !toCity) {
    resultDiv.innerHTML = "Please select both cities."
    return
  }

  if (fromCity === toCity) {
    resultDiv.innerHTML = "Please select different cities."
    return
  }

  const route = `${fromCity}-${toCity}`
  const miles = milesData[route] || Math.floor(Math.random() * 3000) + 500

  resultDiv.innerHTML = `You will earn <strong>${miles} miles</strong> for this route!`
}

// Utility Functions
function showMessage(message, type) {
  // Remove existing messages
  const existingMessages = document.querySelectorAll(".success-message, .error-message")
  existingMessages.forEach((msg) => msg.remove())

  // Create new message
  const messageDiv = document.createElement("div")
  messageDiv.className = type === "success" ? "success-message" : "error-message"
  messageDiv.textContent = message

  // Insert message at the top of the body
  document.body.insertBefore(messageDiv, document.body.firstChild);
  messageDiv.scrollIntoView({ behavior: "smooth" })

  // Auto remove after 5 seconds
  setTimeout(() => {
    messageDiv.remove()
  }, 5000)
}

// Smooth scrolling for anchor links (only for internal anchors on the same page)
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href").substring(1);
    const targetElement = document.getElementById(targetId);

    if (targetElement && window.location.pathname.split("/").pop() === this.pathname.split("/").pop()) {
      e.preventDefault(); // Prevent default only if it's an internal anchor on the same page
      targetElement.scrollIntoView({
        behavior: "smooth",
      });
    }
  });
});


// Add some interactive animations
function addInteractiveAnimations() {
  // Parallax effect for hero section (only on home.html)
  const heroImage = document.querySelector("#home .hero-image img");
  if (heroImage) {
    window.addEventListener("scroll", () => {
      const scrolled = window.pageYOffset
      heroImage.style.transform = `translateY(${scrolled * 0.5}px)`
    })
  }


  // Intersection Observer for animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }, observerOptions)

  // Observe elements for animation
  const animateElements = document.querySelectorAll(".feature, .service, .experience-card, .destination, .tier")
  animateElements.forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(30px)"
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
    observer.observe(el)
  })
}

// Initialize animations when DOM is loaded
document.addEventListener("DOMContentLoaded", addInteractiveAnimations)

// Add loading states and better UX
function enhanceUserExperience() {
  // Add loading states to buttons
  const buttons = document.querySelectorAll("button")
  buttons.forEach((button) => {
    button.addEventListener("click", function () {
      if (!this.disabled) {
        this.style.transform = "scale(0.98)"
        setTimeout(() => {
          this.style.transform = "scale(1)"
        }, 150)
      }
    })
  })

  // Add hover effects to cards
  const cards = document.querySelectorAll(".flight-card, .experience-card, .service, .destination, .tier")
  cards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-10px)"
    })

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0)"
    })
  })
}

// Initialize UX enhancements
document.addEventListener("DOMContentLoaded", enhanceUserExperience)

// Newsletter subscription (only on home.html)
function setupNewsletterForm() {
  const newsletterForm = document.getElementById("newsletter-form")

  if (newsletterForm) { // Ensure element exists on the current page
    newsletterForm.addEventListener("submit", function (e) {
      e.preventDefault()

      const email = this.querySelector('input[type="email"]').value
      const checkbox = this.querySelector('input[type="checkbox"]').checked

      if (!checkbox) {
        showMessage("Please agree to receive promotional emails.", "error")
        return
      }

      // Show loading state
      const submitBtn = this.querySelector('button[type="submit"]')
      const originalText = submitBtn.textContent
      submitBtn.innerHTML = '<div class="loading"></div> Subscribing...'
      submitBtn.disabled = true

      // Simulate API call
      setTimeout(() => {
        showMessage(`Thank you for subscribing! Welcome to SkyWings newsletter, ${email}`, "success")
        this.reset()

        // Reset button
        submitBtn.textContent = originalText
        submitBtn.disabled = false
      }, 2000)
    })
  }
}

// Offer buttons functionality (only on home.html)
function setupOfferButtons() {
  const offerButtons = document.querySelectorAll(".offer-btn")

  offerButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const offerCard = this.closest(".offer-card")
      const offerTitle = offerCard.querySelector("h3").textContent

      // Show offer details modal or redirect to booking
      showMessage(`Great choice! "${offerTitle}" offer selected. Redirecting to booking...`, "success")

      // Simulate redirect to booking with offer applied
      setTimeout(() => {
        window.location.href = 'plan-book.html'; // Redirect to plan-book page
      }, 2000)
    })
  })
}

// News article interactions (only on home.html)
function setupNewsInteractions() {
  const readMoreLinks = document.querySelectorAll(".read-more")

  readMoreLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault()

      const article = this.closest(".news-article")
      const title = article.querySelector("h3, h4").textContent

      // Simulate opening full article
      showMessage(`Opening full article: "${title}"`, "success")

      // In a real application, this would open the full article page
      console.log("Opening article:", title)
    })
  })
}

// Animate elements on scroll
function setupScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-in")
      }
    })
  }, observerOptions)

  // Observe offer cards and news articles
  const animateElements = document.querySelectorAll(".offer-card, .news-article")
  animateElements.forEach((el) => {
    observer.observe(el)
  })
}

// Add CSS animation class (this is a style, could be in CSS directly)
function addAnimationStyles() {
  const style = document.createElement("style")
  style.textContent = `
    .offer-card, .news-article {
      opacity: 0;
      transform: translateY(30px);
      transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .offer-card.animate-in, .news-article.animate-in {
      opacity: 1;
      transform: translateY(0);
    }
    
    .offer-card:nth-child(2) { transition-delay: 0.1s; }
    .offer-card:nth-child(3) { transition-delay: 0.2s; }
    .offer-card:nth-child(4) { transition-delay: 0.3s; }
    
    .news-article:nth-child(2) { transition-delay: 0.1s; }
    .news-article:nth-child(3) { transition-delay: 0.2s; }
    .news-article:nth-child(4) { transition-delay: 0.3s; }
  `
  document.head.appendChild(style)
}

// Add seasonal offers rotation (only on home.html)
function rotateSeasonalOffers() {
  const offers = [
    {
      title: "Winter Wonderland Sale",
      description: "Escape to snowy destinations with up to 35% off",
      discount: "Up to 35% OFF",
      validity: "Valid until Dec 31",
      image: "winter mountain resort with snow",
    },
    {
      title: "Spring Break Special",
      description: "Perfect weather destinations for your spring getaway",
      discount: "From LKR 120,000",
      validity: "March - April only",
      image: "spring flowers and sunny destination",
    },
    {
      title: "Summer Escape Sale",
      description: "Fly to tropical destinations with up to 40% off regular fares",
      discount: "Up to 40% OFF",
      validity: "Valid until Aug 31",
      image: "tropical beach destination",
    },
  ]

  // This would rotate offers based on current season
  const currentMonth = new Date().getMonth()
  let seasonalOffer

  if (currentMonth >= 11 || currentMonth <= 1) {
    seasonalOffer = offers[0] // Winter
  } else if (currentMonth >= 2 && currentMonth <= 4) {
    seasonalOffer = offers[1] // Spring
  } else {
    seasonalOffer = offers[2] // Summer
  }

  // Update the featured offer if needed (this part would require DOM manipulation)
  // For now, just log it.
  console.log("Current seasonal offer:", seasonalOffer)
}

// Update the main initialization to include page-specific loading
document.addEventListener("DOMContentLoaded", () => {
  initializeApp()
});
