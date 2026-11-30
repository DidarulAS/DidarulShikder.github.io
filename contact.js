/* SHARED CONTACT SIDEBAR */

const contactIcons = {
  email: `
    <rect x="3" y="5" width="18" height="14" rx="2"/>
    <path d="m3 7 9 6 9-6"/>
  `,
  phone: `
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2
      19.8 19.8 0 0 1-8.6-3.1
      19.5 19.5 0 0 1-6-6
      19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3
      a2 2 0 0 1 2 1.7l.4 2.8a2 2 0 0 1-.6 1.7L7.6 9.5
      a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 1.7-.6l2.8.4
      a2 2 0 0 1 1.7 2z"/>
  `,
  linkedin: `
    <rect x="3" y="3" width="18" height="18" rx="2"/>
    <path d="M8 10v7M8 7h.01M12 17v-7m0 3a3 3 0 0 1 6 0v4"/>
  `,
  pin: `
    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z"/>
    <circle cx="12" cy="10" r="2.5"/>
  `,
  external: `
    <path d="M13 5h6v6M19 5l-9 9"/>
    <path d="M19 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/>
  `
};

function contactIcon(name) {
  return `
    <svg class="contact-icon"
         viewBox="0 0 24 24"
         fill="none"
         stroke="currentColor"
         stroke-width="2"
         stroke-linecap="round"
         stroke-linejoin="round"
         aria-hidden="true">
      ${contactIcons[name]}
    </svg>
  `;
}

const postalAddress =
  "7/21 Frost Road, Mount Roskill, Auckland 1041, New Zealand";

const mapQuery = encodeURIComponent(postalAddress);

document.querySelectorAll("[data-contact-sidebar]").forEach(sidebar => {
  sidebar.innerHTML = `
    <h2>Contact</h2>

    <address>

      <div class="contact-item">
        ${contactIcon("email")}
        <div>
          <span class="contact-label">Email</span>
          <a class="contact-value"
             href="mailto:didar.mist@gmail.com">
            didar.mist@gmail.com
          </a>
        </div>
      </div>

      <div class="contact-item">
        ${contactIcon("phone")}
        <div>
          <span class="contact-label">Mobile</span>
          <a class="contact-value" href="tel:+64277778914">
            027 777 8914
          </a>
        </div>
      </div>

      <div class="contact-item">
        ${contactIcon("linkedin")}
        <div>
          <span class="contact-label">LinkedIn</span>
          <a class="contact-value"
             href="https://www.linkedin.com/in/didarmist">
            View professional profile
          </a>
        </div>
      </div>

      <div class="contact-item">
        ${contactIcon("pin")}
        <div>
          <span class="contact-label">Postal address</span>
          <div class="contact-value">
            7/21 Frost Road<br>
            Mount Roskill<br>
            Auckland 1041<br>
            New Zealand
          </div>
        </div>
      </div>

    </address>

    <div class="contact-map">
      <iframe
        title="Google Map of the postal address"
        src="https://www.google.com/maps?q=${mapQuery}&output=embed"
        loading="lazy"
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen>
      </iframe>

      <a class="contact-map-link"
         href="https://www.google.com/maps/search/?api=1&query=${mapQuery}"
         target="_blank"
         rel="noopener noreferrer">
        ${contactIcon("external")}
        Open in Google Maps
      </a>
    </div>
  `;
});
