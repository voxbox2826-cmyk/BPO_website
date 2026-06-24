// ===== Header Scroll Effect =====
const header = document.querySelector("[data-header]");
const navToggle = document.querySelector("[data-nav-toggle]");
const navMenu = document.querySelector("[data-nav-menu]");

function updateHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
}

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

// ===== Mobile Menu Toggle =====
navToggle?.addEventListener("click", () => {
  const isOpen = header.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  document.body.style.overflow = isOpen ? "hidden" : "";
});

// Close menu on link click
navMenu?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    header.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }
});

// Close menu on Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && header.classList.contains("is-open")) {
    header.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    navToggle.focus();
  }
});

// ===== Service Filter =====
const filterButtons = document.querySelectorAll("[data-filter]");
const serviceCards = document.querySelectorAll("[data-category]");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    
    filterButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("active", isActive);
      item.setAttribute("aria-selected", String(isActive));
    });
    
    serviceCards.forEach((card) => {
      const matches = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !matches);
    });
  });
});

// ===== Calculator =====
const calculator = document.querySelector("[data-calculator]");
if (calculator) {
  const agents = calculator.querySelector("[data-agents]");
  const agentCount = calculator.querySelector("[data-agent-count]");
  const coverage = calculator.querySelector("[data-coverage]");
  const complexity = calculator.querySelector("[data-complexity]");
  const estimate = calculator.querySelector("[data-estimate]");

  function currency(value) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0
    }).format(value);
  }

  function calculate() {
    const seats = Number(agents.value);
    const base = Number(coverage.value);
    const complex = Number(complexity.value);
    const supervisor = seats >= 8 ? 900 : 450;
    const monthly = seats * (base + complex) + supervisor;
    agentCount.textContent = seats;
    estimate.textContent = currency(monthly);
  }

  ["input", "change"].forEach((eventName) => {
    agents.addEventListener(eventName, calculate);
    coverage.addEventListener(eventName, calculate);
    complexity.addEventListener(eventName, calculate);
  });

  calculate();
}

// ===== Contact Form =====
const leadForm = document.querySelector("[data-lead-form]");
const statusEl = document.querySelector("[data-form-status]");

leadForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!leadForm.checkValidity()) {
    leadForm.reportValidity();
    return;
  }

  const data = new FormData(leadForm);
  const lead = {
    name: data.get("name"),
    email: data.get("email"),
    region: data.get("region"),
    service: data.get("service"),
    message: data.get("message"),
    capturedAt: new Date().toISOString()
  };

  localStorage.setItem("voxbridge:lastLead", JSON.stringify(lead));

  const subject = encodeURIComponent(`New VoxBridge inquiry from ${lead.name}`);
  const body = encodeURIComponent(
    `Name: ${lead.name}\nEmail: ${lead.email}\nRegion: ${lead.region}\nService: ${lead.service}\n\nMessage:\n${lead.message}`
  );

  statusEl.innerHTML = `
    ✅ Lead captured! 
    <a href="mailto:hello@voxbridgeglobal.com?subject=${subject}&body=${body}" style="color: #28bd87; font-weight: 600;">
      Open prepared email →
    </a>
  `;
  leadForm.reset();
});

// ===== Animated Counters =====
const statNumbers = document.querySelectorAll("[data-count]");
let countersAnimated = false;

const animateCounters = () => {
  if (countersAnimated) return;
  
  statNumbers.forEach((stat) => {
    const target = parseInt(stat.getAttribute("data-count"));
    const duration = 2000;
    const step = Math.max(1, Math.floor(target / 60));
    let current = 0;
    
    const updateCounter = () => {
      current += step;
      if (current >= target) {
        stat.textContent = target;
        return;
      }
      stat.textContent = current;
      requestAnimationFrame(updateCounter);
    };
    
    updateCounter();
  });
  
  countersAnimated = true;
};

// Trigger counters when they come into view
const heroStats = document.querySelector(".hero-stats");
if (heroStats) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
      }
    });
  }, { threshold: 0.3 });
  
  observer.observe(heroStats);
}

// ===== Smooth Scroll for Anchor Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === "#top" || href === "#") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const headerHeight = header?.offsetHeight || 74;
      const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
      window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    }
  });
});