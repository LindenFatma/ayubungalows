document.addEventListener('DOMContentLoaded', function() {
  // Tarih seçicileri (flatpickr)
  const checkoutCalendar = flatpickr("#checkout-input", {
    dateFormat: "d.m.Y",
    minDate: "today",
    locale: "de"
  });

  flatpickr("#checkin-input", {
    dateFormat: "d.m.Y",
    locale: "de",
    minDate: "today",
    onChange: function(selectedDates) {
      if (selectedDates.length > 0) {
        checkoutCalendar.set('minDate', selectedDates[0]);
      }
    }
  });

  // Filtreleme butonu için click eventi
  const searchButton = document.getElementById('search-button');
  if (searchButton) {
    searchButton.addEventListener('click', function(e) {
      e.preventDefault(); // Form submit olmasını engeller
      filterAccommodations();
    });
    
    // Enter tuşuna basıldığında da filtreleme yapması için
    document.querySelector('.filter-container').addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        filterAccommodations();
      }
    });
  }

  // Filtreleme fonksiyonu
  function filterAccommodations() {
    console.log("Filtreleme fonksiyonu çalıştı!"); // Test için
    
    const roomTypeSelect = document.getElementById('room-type');
    const guestSelect = document.querySelector('.guest-select');
    
    const selectedType = roomTypeSelect ? roomTypeSelect.value : 'all';
    const selectedGuests = guestSelect ? parseInt(guestSelect.value) : 2;
    
    const cards = document.querySelectorAll('.card-container');
    let visibleCards = 0;
    
    cards.forEach(card => {
      const accommodationCard = card.querySelector('.accommodation-card');
      if (!accommodationCard) return;
      
      // Tip kontrolü
      const typeMatch = selectedType === 'all' || accommodationCard.classList.contains(selectedType);
      
      // Konuk sayısı kontrolü
      const guestElement = accommodationCard.querySelector('.icon-list li:nth-child(2) .icon-text');
      const maxGuests = guestElement ? parseInt(guestElement.textContent) : 2;
      const guestsMatch = maxGuests >= selectedGuests;
      
      if (typeMatch && guestsMatch) {
        card.style.display = 'block';
        visibleCards++;
      } else {
        card.style.display = 'none';
      }
    });
    
    // Sonuç bulunamazsa mesaj göster
    showNoResultsMessage(visibleCards === 0);
  }

  function showNoResultsMessage(show) {
    let message = document.getElementById('no-results-message');
    const grid = document.querySelector('#unterkuenfte .grid');
    
    if (show && !message && grid) {
      message = document.createElement('div');
      message.id = 'no-results-message';
      message.innerHTML = `
        <p style="text-align:center; grid-column:1/-1; padding:2rem;">
          Keine Unterkünfte gefunden. Bitte ändern Sie Ihre Suchkriterien.
        </p>
      `;
      grid.appendChild(message);
    } else if (!show && message) {
      message.remove();
    }
  }
  
  // Sayfa yüklendiğinde ilk filtreleme
  filterAccommodations();
});