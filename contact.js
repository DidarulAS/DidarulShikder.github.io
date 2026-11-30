/* SMOOTH SCROLL TO CONTACT */

html {
  scroll-behavior: smooth;
}

/* REMOVE THE OLD RIGHT-HAND SIDEBAR LAYOUT */

.portfolio-layout,
.portfolio-layout.experience-layout {
  display: block;
  max-width: 1100px;
  margin: 0 auto;
  padding: 24px 24px 40px;
}

.portfolio-layout > main {
  width: 100%;
  min-width: 0;
  max-width: none;
  margin: 0;
  padding: 0;
}

.experience-heading {
  max-width: 1100px;
}

/* SHARED BOTTOM CONTACT BLOCK */

.contact-footer {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 24px 32px;
  scroll-margin-top: 24px;
}

.contact-panel {
  background: #fff;
  border: 1px solid #dce4ed;
  border-radius: 12px;
  padding: 24px;
  color: #24364a;
}

.contact-panel h2 {
  margin: 0 0 20px;
  color: #173b60;
  font-size: 28px;
  line-height: 1.2;
}

.contact-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0;
  margin: 0;
  font-style: normal;
}

.contact-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  min-width: 0;
  padding: 0 20px;
  border-left: 1px solid #dce4ed;
}

.contact-item:first-child {
  padding-left: 0;
  border-left: 0;
}

.contact-item:last-child {
  padding-right: 0;
}

.contact-icon {
  flex: 0 0 23px;
  width: 23px;
  height: 23px;
  margin-top: 2px;
  color: #173b60;
}

.contact-label {
  display: block;
  margin-bottom: 4px;
  color: #102a47;
  font-size: 15px;
  font-weight: 750;
  line-height: 1.3;
}

.contact-value {
  font-size: 14px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}

.contact-panel a {
  color: #1765b5;
  text-underline-offset: 3px;
}

.contact-panel a:hover {
  color: #0b192e;
}

.contact-panel a:focus-visible {
  outline: 3px solid #72b9ff;
  outline-offset: 4px;
}

/* TABLET */

@media (max-width: 900px) {
  .contact-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 22px;
  }

  .contact-item {
    padding: 0;
    border: 0;
  }
}

/* MOBILE */

@media (max-width: 600px) {
  .portfolio-layout,
  .portfolio-layout.experience-layout {
    padding: 24px 16px 32px;
  }

  .contact-footer {
    padding: 0 16px 24px;
  }

  .contact-panel {
    padding: 20px;
  }

  .contact-grid {
    grid-template-columns: 1fr;
    gap: 18px;
  }
}

/* ACCESSIBILITY */

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
}

/* PRINT */

@media print {
  .contact-footer {
    padding: 0;
    margin-top: 20px;
    break-inside: avoid;
  }
}
