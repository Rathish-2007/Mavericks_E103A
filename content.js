// Load Socket.IO client
const script = document.createElement('script');
script.src = 'https://cdn.socket.io/4.7.2/socket.io.min.js';

script.onload = () => {
  const socket = io('http://localhost:3000');

  socket.on('new-ad', (ad) => {
    showPopup(ad);
  });
};

function showPopup(ad) {
  // Create popup if not exists
  let popup = document.getElementById('websitePopup');
  if (!popup) {
    popup = document.createElement('div');
    popup.id = 'websitePopup';
    popup.innerHTML = `
      <div class="popup-content loading">
        <h2 id="popupBusinessType"></h2>
        <iframe id="websiteFrame" src="" width="100%" height="400px"></iframe>
        <button id="closePopup">Close</button>
      </div>
    `;
    document.body.appendChild(popup);

    // Add close event
    document.getElementById('closePopup').addEventListener('click', () => {
      closePopup();
    });

    // Click outside to close
    popup.addEventListener('click', (e) => {
      if (e.target === popup) {
        closePopup();
      }
    });

    // ESC key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && popup.style.display !== 'none') {
        closePopup();
      }
    });
  }

  // Create bottom ad if not exists
  let bottomAd = document.getElementById('bottomAd');
  if (!bottomAd) {
    bottomAd = document.createElement('div');
    bottomAd.id = 'bottomAd';
    bottomAd.innerHTML = `
      <div class="ad-content">
        <p>Check out our amazing deals!</p>
        <button class="ad-cta">Shop Now</button>
        <button class="ad-close">×</button>
      </div>
    `;
    document.body.appendChild(bottomAd);

    // Ad close
    document.querySelector('.ad-close').addEventListener('click', () => {
      bottomAd.style.animation = 'slideDownAd 0.5s ease';
      setTimeout(() => {
        bottomAd.style.display = 'none';
      }, 500);
    });

    // Ad CTA
    document.querySelector('.ad-cta').addEventListener('click', () => {
      alert('Thank you for your interest! Redirecting to our shop...');
    });
  }

  // Set values
  document.getElementById('popupBusinessType').textContent = ad.title;
  const frame = document.getElementById('websiteFrame');
  frame.src = ad.url;

  // Show popup
  popup.style.display = 'block';
  document.body.style.overflow = 'hidden';

  // Show ad
  bottomAd.style.display = 'block';

  // Remove loading on load
  frame.onload = function() {
    document.querySelector('.popup-content').classList.remove('loading');
  };
}

function closePopup() {
  const popup = document.getElementById('websitePopup');
  const bottomAd = document.getElementById('bottomAd');
  const frame = document.getElementById('websiteFrame');

  popup.style.display = 'none';
  document.body.style.overflow = 'auto';

  // Hide ad
  if (bottomAd) {
    bottomAd.style.display = 'none';
  }

  // Clear iframe
  setTimeout(() => {
    frame.src = '';
    document.querySelector('.popup-content').classList.remove('loading');
  }, 400);
}

async function submitAd() {
  const title = document.getElementById("title").value;
  const url = document.getElementById("url").value;

  if (!title || !url) {
    alert("Please fill in both fields.");
    return;
  }

  try {
    const response = await fetch("http://localhost:3000/submit-ad", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, url })
    });

    if (response.ok) {
      alert("Ad submitted successfully!");
      window.location.reload(); // This refreshes the page
    } else {
      alert("Error submitting ad.");
    }
  } catch (error) {
    console.error("Submission failed:", error);
    alert("Could not connect to the server.");
  }
}