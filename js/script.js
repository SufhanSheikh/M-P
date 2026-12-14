(function () {
  "use strict";

  const config = window.SITE_CONFIG;
  const serviceList = [
    { id: "courier", title: "M&P Courier", icon: "fa-box", short: "Parcel booking, domestic delivery and tracking assistance.", image: "photo-1580674285054-bed31e145f59" },
    { id: "biometric", title: "Biometric Verification", icon: "fa-fingerprint", short: "Convenient biometric assistance for supported services.", image: "photo-1551836022-d5d88e9218df" },
    { id: "printing", title: "Printing Services", icon: "fa-print", short: "Clear black & white and color printing for your documents.", image: "photo-1497366754035-f200968a6e72" },
    { id: "photocopy", title: "Photocopy Services", icon: "fa-copy", short: "Quick, crisp copies for single pages or bulk requirements.", image: "photo-1455390582262-044cdead277a" },
    { id: "estamp", title: "E-Stamp Paper", icon: "fa-file-signature", short: "Guidance for court, property and affidavit e-stamp needs.", image: "photo-1505664194779-8beaceb93744" },
    { id: "scanning", title: "Scanning & Email", icon: "fa-file-arrow-up", short: "Scan paperwork to clear PDFs and send it where you need.", image: "photo-1516321318423-f06f85e504b3" },
    { id: "lamination", title: "Lamination & Binding", icon: "fa-book-open", short: "Protect important pages and neatly bind your documents.", image: "photo-1455390582262-044cdead277a" },
    { id: "photos", title: "Passport Photos", icon: "fa-camera", short: "Passport-size photos and convenient photo printing.", image: "photo-1516035069371-29a1b244cc32" },
    { id: "forms", title: "Online Forms", icon: "fa-file-circle-check", short: "Help with job, admission and government applications.", image: "photo-1450101499163-c8848c66ca85" }
  ];

  const serviceDetails = {
    courier: {
      eyebrow: "Fast, trusted delivery",
      description: "Book documents and parcels with friendly, in-person support. We can help prepare your shipment, explain available options and guide you on tracking. Rates and delivery estimates depend on destination, weight and current carrier terms.",
      documents: ["Sender's valid contact number and address", "Recipient's complete name, phone and delivery address", "Parcel contents and approximate weight"],
      steps: ["Bring your properly packed parcel to the shop.", "Share sender and recipient details; we’ll confirm applicable service options and rates.", "Keep your booking receipt and use its tracking number to check progress."],
      faqs: [["Can you track an existing parcel?", "Yes. Bring or enter your tracking number; tracking shown on this website is a demo. For an official update, contact the carrier."], ["Are courier prices fixed?", "No. Final rates vary by destination, weight, service and current carrier pricing."]]
    },
    biometric: {
      eyebrow: "Convenient in-person assistance",
      description: "Get assistance with supported biometric verification processes for services such as SIMs or participating banks. Verification is subject to the relevant provider's eligibility, systems and rules.",
      documents: ["Original valid CNIC, where required", "Relevant account, application or SIM details", "The registered person must be present for their own verification"],
      steps: ["Ask us which verification service is currently supported.", "Bring the required original identification and attend in person.", "Complete verification directly through the authorized service process."],
      faqs: [["Can you verify someone who is not present?", "No. The person being verified must attend and complete the process themselves."], ["Is verification guaranteed?", "No. Approval and availability depend on the relevant provider and their systems."]]
    },
    printing: {
      eyebrow: "Print-ready paperwork",
      description: "Print forms, assignments, letters and everyday documents in black & white or color. Bring a file on your device or send it to us through a channel agreed in the shop.",
      documents: ["Your document in PDF or a commonly supported file format", "A USB drive or access to the file on your phone", "Print preferences such as copies, color and page size"],
      steps: ["Share your file and tell us the required page size and number of copies.", "Review the print preview and confirm the quoted price.", "Collect your pages and check them before leaving."],
      faqs: [["Can I print from my phone?", "Yes, ask in shop about the available file-transfer options."], ["Can you print double-sided?", "Ask us when placing the order; availability depends on the document and equipment."]]
    },
    photocopy: {
      eyebrow: "Neat copies, made easy",
      description: "Get readable black & white or color copies of documents, forms and records. Bulk copy requests are welcome; we can confirm the total after checking the page count.",
      documents: ["Original documents or clear source pages", "Any special copy size or color requirements", "For bulk jobs, an estimated number of copies"],
      steps: ["Bring the originals and tell us the copy size and quantity.", "We’ll check the pages and confirm the price.", "Review your copies and collect the originals."],
      faqs: [["Do you handle bulk photocopying?", "Yes. Ask us for a quote based on pages, copies and color requirements."], ["Can you copy both sides?", "Tell us your preference when you place the request."]]
    },
    estamp: {
      eyebrow: "Guidance for important documents",
      description: "We help customers with the e-stamp paper process for eligible court, property and affidavit requirements. Applicable stamp duty, eligibility and official requirements are determined by the relevant authorities.",
      documents: ["CNIC details of the relevant parties", "Purpose and type of document", "Property or case details, if applicable"],
      steps: ["Tell us the document purpose so we can outline the information typically needed.", "Provide accurate party details and verify all information before submission.", "Review the issued details and pay applicable official charges and service fees."],
      faqs: [["Does the listed service fee include stamp duty?", "No. Government stamp duty and other official charges are separate unless explicitly confirmed."], ["Can you provide legal advice?", "We provide document facilitation only, not legal advice. Consult a qualified lawyer for legal guidance."]]
    },
    scanning: {
      eyebrow: "Your papers, digitally ready",
      description: "Turn paper documents into clear digital files. We can scan to PDF and assist with emailing or sharing files, subject to your instructions and the available connection.",
      documents: ["The original pages to scan", "Recipient email address, if sending by email", "Any file naming, page order or color preferences"],
      steps: ["Bring clean, uncreased pages and specify the desired output.", "Review the scan for legibility and page order.", "Confirm the recipient address before we help send the file."],
      faqs: [["Can you scan several pages into one PDF?", "Yes, let us know your page order before scanning."], ["Will you keep a copy of my documents?", "We handle files only to complete your request; tell us if you want the working copy removed after delivery."]]
    },
    lamination: {
      eyebrow: "Protect and present",
      description: "Protect frequently handled papers with lamination or give reports and project documents a tidy finish with binding. Please ask us to confirm available sizes and turnaround before ordering.",
      documents: ["The original pages to laminate or bind", "Preferred size and binding style, if applicable", "Any finishing instructions"],
      steps: ["Bring the pages and select a suitable size or finish.", "We’ll check suitability and confirm the price and timing.", "Check the finished item at collection."],
      faqs: [["Can laminated documents be altered later?", "Lamination is generally permanent, so check the document carefully before confirming."], ["Do you bind reports?", "Ask us about current binding styles and maximum page capacity."]]
    },
    photos: {
      eyebrow: "Photo services for applications",
      description: "Get passport-size photo sets and convenient photo printing for common application needs. Photo size and background requirements vary by authority, so please confirm the specification before printing.",
      documents: ["A recent, clear photo or attend in person for available photo options", "The required photo dimensions and background", "The application or authority's photo guidelines"],
      steps: ["Tell us the required dimensions and background.", "Approve the photo selection and print layout.", "Check the printed photos match the requested specification."],
      faqs: [["Do all departments accept the same photo size?", "No. Confirm current photo specifications with the relevant department first."], ["Can I bring a digital photo?", "Yes, bring the original-quality image file where possible."]]
    },
    forms: {
      eyebrow: "Application assistance, with care",
      description: "Get practical help with online job, admission and government forms. You provide and verify your information; submission and approval remain with the relevant organization.",
      documents: ["Your own valid contact and identity information", "Certificates or details required by the specific form", "A working email address and phone number"],
      steps: ["Bring the form requirements and supporting information.", "Review every field carefully before you authorize submission.", "Keep your application number, receipt and any confirmation."],
      faqs: [["Can you guarantee an application will be accepted?", "No. Decisions are made by the organization receiving the application."], ["Do you pay government fees for me?", "Official fees are separate. We’ll explain any payment steps before proceeding."]]
    }
  };

  function waLink(message) {
    return "https://wa.me/" + config.whatsapp + "?text=" + encodeURIComponent(message || "Hi, I have a question about your services.");
  }

  function icon(name) {
    return '<i class="fa-solid ' + name + '" aria-hidden="true"></i>';
  }

  function renderHeader() {
    const header = document.querySelector("[data-site-header]");
    if (!header) return;
    const currentPage = location.pathname.split("/").pop() || "index.html";
    header.innerHTML = '<div class="topbar"><div class="container topbar-inner">' +
      '<a href="tel:' + config.phone.replace(/[^\d+]/g, "") + '">' + icon("fa-phone") + '<span>' + config.phone + '</span></a>' +
      '<a href="' + waLink("Hi, I have a question.") + '" target="_blank" rel="noopener">' + icon("fa-brands fa-whatsapp") + '<span>WhatsApp us</span></a>' +
      '<span class="topbar-hours">' + icon("fa-clock") + '<span>' + config.timings + '</span></span>' +
      '<span class="topbar-address">' + icon("fa-location-dot") + '<span>' + config.address + '</span></span></div></div>' +
      '<div class="nav-wrap"><nav class="container navbar" aria-label="Main navigation">' +
      '<a class="brand" href="index.html" aria-label="M&P Services home"><span class="brand-mark">M<span>&amp;</span>P</span><span class="brand-copy">Courier &amp; Services <small>POINT · RAWALPINDI</small></span></a>' +
      '<button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false"><span></span><span></span><span></span></button>' +
      '<div class="nav-links"><a href="index.html" ' + (currentPage === "index.html" ? 'aria-current="page"' : '') + '>Home</a>' +
      '<a href="index.html#services">Services</a><a href="tracking.html" ' + (currentPage === "tracking.html" ? 'aria-current="page"' : '') + '>Tracking</a>' +
      '<a href="about.html" ' + (currentPage === "about.html" ? 'aria-current="page"' : '') + '>About Us</a>' +
      '<a href="contact.html" ' + (currentPage === "contact.html" ? 'aria-current="page"' : '') + '>Contact</a>' +
      '<a class="nav-cta" href="contact.html">Visit our shop <span>↗</span></a></div></nav></div>';
  }

  function renderFooter() {
    const footer = document.querySelector("[data-site-footer]");
    if (!footer) return;
    footer.innerHTML = '<div class="footer-main"><div class="container footer-grid">' +
      '<div class="footer-about"><a class="brand brand-light" href="index.html"><span class="brand-mark">M<span>&amp;</span>P</span><span class="brand-copy">Courier &amp; Services <small>POINT · RAWALPINDI</small></span></a>' +
      '<p>Your neighborhood stop for courier, printing and everyday documentation services in Rawalpindi.</p>' +
      '<a class="footer-wa" href="' + waLink("Hi, I would like to ask about your services.") + '" target="_blank" rel="noopener">' + icon("fa-brands fa-whatsapp") + ' Chat on WhatsApp</a></div>' +
      '<div><h3>Explore</h3><a href="index.html#services">All services</a><a href="tracking.html">Parcel tracking</a><a href="about.html">About us</a><a href="contact.html">Contact</a></div>' +
      '<div><h3>Our services</h3>' + serviceList.slice(0, 4).map(s => '<a href="' + s.id + '.html">' + s.title + '</a>').join("") + '<a href="index.html#services">View all services →</a></div>' +
      '<div><h3>Visit our shop</h3><p>' + icon("fa-location-dot") + ' ' + config.address + '</p><p>' + icon("fa-clock") + ' ' + config.timings + '</p>' +
      '<a href="tel:' + config.phone.replace(/[^\d+]/g, "") + '">' + icon("fa-phone") + ' ' + config.phone + '</a></div></div></div>' +
      '<div class="footer-bottom"><div class="container"><span>© <span data-year></span> M&amp;P Courier &amp; Services Point</span><span>Helpful service. Right around the corner.</span></div></div>';
    footer.querySelector("[data-year]").textContent = new Date().getFullYear();
  }

  function serviceCard(service) {
    return '<article class="service-card reveal" data-search-card data-name="' + (service.title + " " + service.short).toLowerCase() + '">' +
      '<a class="service-card-image" href="' + service.id + '.html" style="--card-image:url(https://images.unsplash.com/' + service.image + '?auto=format&fit=crop&w=720&q=80)" aria-label="' + service.title + '">' +
      '<span class="service-icon">' + icon(service.icon) + '</span></a><div class="service-card-content"><span class="card-kicker">SERVICE ' + String(serviceList.indexOf(service) + 1).padStart(2, "0") + '</span>' +
      '<h3><a href="' + service.id + '.html">' + service.title + '</a></h3><p>' + service.short + '</p><a class="text-link" href="' + service.id + '.html">Explore service <span>→</span></a></div></article>';
  }

  function renderHome() {
    const grid = document.querySelector("[data-service-grid]");
    if (!grid) return;
    grid.innerHTML = serviceList.map(serviceCard).join("");
    const search = document.querySelector("[data-service-search]");
    const result = document.querySelector("[data-search-result]");
    if (search) search.addEventListener("input", function () {
      const term = search.value.trim().toLowerCase();
      let shown = 0;
      grid.querySelectorAll("[data-search-card]").forEach(card => {
        const match = card.dataset.name.includes(term);
        card.hidden = !match;
        if (match) shown += 1;
      });
      if (result) result.textContent = term ? (shown ? shown + " service" + (shown === 1 ? "" : "s") + " found" : "No services found. Try another search.") : "";
    });
  }

  function listItems(items) {
    return items.map(item => "<li>" + item + "</li>").join("");
  }

  function renderService() {
    const page = document.querySelector("[data-service-page]");
    if (!page) return;
    const service = serviceList.find(item => item.id === page.dataset.service);
    if (!service) return;
    const details = serviceDetails[service.id];
    const prices = config.prices[service.id] || [];
    page.innerHTML = '<section class="service-hero" style="--hero-image:url(https://images.unsplash.com/' + service.image + '?auto=format&fit=crop&w=1800&q=85)">' +
      '<div class="container service-hero-content"><div class="breadcrumbs"><a href="index.html">Home</a><span>/</span><a href="index.html#services">Services</a><span>/</span><span>' + service.title + '</span></div>' +
      '<span class="eyebrow eyebrow-light">' + details.eyebrow + '</span><h1>' + service.title + '</h1><p>' + service.short + '</p>' +
      '<a class="button button-primary" href="' + waLink("Hi, I’d like to ask about " + service.title + ".") + '" target="_blank" rel="noopener">' + icon("fa-brands fa-whatsapp") + ' Ask about this service</a></div></section>' +
      '<section class="section service-intro"><div class="container service-intro-grid"><div><span class="eyebrow">HOW WE CAN HELP</span><h2>Helpful, local service from start to finish.</h2><p>' + details.description + '</p>' +
      '<div class="service-trust">' + icon("fa-circle-check") + '<span>Clear information · Friendly assistance · Convenient location</span></div></div>' +
      '<aside class="service-quick"><span class="service-icon">' + icon(service.icon) + '</span><h3>Need a quick answer?</h3><p>Message our team with your question and we’ll help you understand what to bring.</p>' +
      '<a class="button button-dark" href="' + waLink("Hi, I have a question about " + service.title + ".") + '" target="_blank" rel="noopener">WhatsApp inquiry <span>↗</span></a></aside></div></section>' +
      '<section class="section section-soft"><div class="container"><div class="section-heading"><span class="eyebrow">STRAIGHTFORWARD PRICING</span><h2>Price guide</h2><p>Indicative prices only. Confirm the final rate with us before ordering.</p></div>' +
      '<div class="table-wrap"><table class="price-table"><thead><tr><th>Service</th><th>Price guide</th></tr></thead><tbody>' + prices.map(row => "<tr><td>" + row[0] + "</td><td>" + row[1] + "</td></tr>").join("") + '</tbody></table></div>' +
      '<p class="fine-print">Prices may change and can depend on size, quantity, destination or official fees. E-stamp duty and government charges are separate.</p></div></section>' +
      '<section class="section"><div class="container two-column-section"><div><span class="eyebrow">BEFORE YOU VISIT</span><h2>What to bring</h2><ul class="check-list">' + listItems(details.documents) + '</ul></div>' +
      '<div><span class="eyebrow">A SIMPLE PROCESS</span><h2>How it works</h2><ol class="number-list">' + details.steps.map((step, i) => '<li><span>' + (i + 1) + '</span><p>' + step + '</p></li>').join("") + '</ol></div></div></section>' +
      '<section class="section section-soft"><div class="container faq-layout"><div><span class="eyebrow">GOOD TO KNOW</span><h2>Frequently asked questions</h2></div><div class="faq-list">' +
      details.faqs.map(item => '<details><summary>' + item[0] + '<span>+</span></summary><p>' + item[1] + '</p></details>').join("") +
      '</div></div></section><section class="section"><div class="container visit-strip"><div><span class="eyebrow">FIND US IN RAWALPINDI</span><h2>We’re nearby when you need us.</h2><p>' + config.address + '</p></div><a class="button button-primary" href="contact.html">Get directions <span>↗</span></a></div></section>';
  }

  function renderContactInfo() {
    document.querySelectorAll("[data-address]").forEach(el => { el.textContent = config.address; });
    document.querySelectorAll("[data-phone]").forEach(el => {
      el.textContent = config.phone;
      el.href = "tel:" + config.phone.replace(/[^\d+]/g, "");
    });
    document.querySelectorAll("[data-email]").forEach(el => {
      el.textContent = config.email;
      el.href = "mailto:" + config.email;
    });
    document.querySelectorAll("[data-timings]").forEach(el => { el.textContent = config.timings; });
    document.querySelectorAll("[data-map]").forEach(el => {
      el.src = "https://maps.google.com/maps?q=" + encodeURIComponent(config.address) + "&output=embed";
      el.title = "Map to " + config.address;
    });
  }

  function bindInteractions() {
    const toggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".nav-links");
    if (toggle && nav) toggle.addEventListener("click", function () {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      nav.classList.toggle("is-open", open);
    });
    document.querySelectorAll(".nav-links a").forEach(link => link.addEventListener("click", function () {
      if (toggle && nav) {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
      }
    }));

    const trackingForm = document.querySelector("[data-tracking-form]");
    if (trackingForm) trackingForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const id = trackingForm.querySelector("input").value.trim();
      const output = document.querySelector("[data-tracking-result]");
      if (!id) return;
      const last = id.charCodeAt(id.length - 1);
      const statuses = ["Booked", "In Transit", "Delivered"];
      const status = statuses[last % statuses.length];
      output.innerHTML = '<div class="tracking-ticket"><div><span class="eyebrow">DEMO TRACKING RESULT</span><h3>' + status + '</h3><p>Tracking ID: <strong>' + id.replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char])) + '</strong></p></div><span class="status-pill">' + icon("fa-circle-check") + ' ' + status + '</span></div><p class="fine-print">This is a sample status for demonstration only. For official parcel updates, contact the courier using the number on your receipt.</p>';
      output.hidden = false;
    });

    const contactForm = document.querySelector("[data-contact-form]");
    if (contactForm) contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;
      const fields = new FormData(contactForm);
      const message = "Hi, I’m " + fields.get("name") + ". Phone: " + fields.get("phone") + ". Service: " + fields.get("service") + ". Message: " + fields.get("message");
      window.open(waLink(message), "_blank", "noopener");
      const feedback = document.querySelector("[data-contact-feedback]");
      if (feedback) feedback.textContent = "Your message is ready in WhatsApp. Please send it there to reach us.";
    });
  }

  function setYearAndWhatsapp() {
    document.querySelectorAll("[data-whatsapp-link]").forEach(link => {
      link.href = waLink(link.dataset.message);
    });
    const floating = document.querySelector("[data-floating-whatsapp]");
    if (floating) floating.href = waLink("Hi, I have a question about your services.");
  }

  function revealOnScroll() {
    const targets = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach(target => target.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    targets.forEach(target => observer.observe(target));
  }

  renderHeader();
  renderFooter();
  renderHome();
  renderService();
  renderContactInfo();
  bindInteractions();
  setYearAndWhatsapp();
  revealOnScroll();
})();
