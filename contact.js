/* SHARED BOTTOM CONTACT BLOCK */

(() => {
  const icons = {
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

    location: `
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z"/>
      <circle cx="12" cy="10" r="2.5"/>
    `
  };

  function icon(name) {
    return `
      <svg class="contact-icon"
           viewBox="0 0 24 24"
           fill="none"
           stroke="currentColor"
           stroke-width="2"
           stroke-linecap="round"
           stroke-linejoin="round"
           aria-hidden="true">
        ${icons[name]}
      </svg>
    `;
  }

  document.querySelectorAll("[data-contact-footer]").forEach(block => {
    block.innerHTML = `
      <div class="contact-panel">

        <h2>Contact</h2>

        <address class="contact-grid">

          <div class="contact-item">
            ${icon("email")}
            <div>
              <span class="contact-label">Email</span>
              <a class="contact-value"
                 href="mailto:didar.mist@gmail.com">
                didar.mist@gmail.com
              </a>
            </div>
          </div>

          <div class="contact-item">
            ${icon("phone")}
            <div>
              <span class="contact-label">Mobile</span>
              <a class="contact-value"
                 href="tel:+64277778914">
                027 777 8914
              </a>
            </div>
          </div>

          <div class="contact-item">
            ${icon("linkedin")}
            <div>
              <span class="contact-label">LinkedIn</span>
              <a class="contact-value"
                 href="https://www.linkedin.com/in/didarmist">
                View professional profile
              </a>
            </div>
          </div>

          <div class="contact-item">
            ${icon("location")}
            <div>
              <span class="contact-label">Location</span>
              <div class="contact-value">
                7/21 Mount Roskill, Auckland 1041,<br>
                New Zealand
              </div>
            </div>
          </div>

        </address>

      </div>
    `;
  });
})();
