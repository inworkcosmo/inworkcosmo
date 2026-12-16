// Initialize Firebase for Contact Form Lead Capture
const firebaseConfig = {
  apiKey: "AIzaSyA5EVkg2K1YoP65Ej3HBGgfHDBOOwnKbSs",
  authDomain: "inworkcosmo.firebaseapp.com",
  projectId: "inworkcosmo",
  storageBucket: "inworkcosmo.firebasestorage.app",
  messagingSenderId: "384225621712",
  appId: "1:384225621712:web:5767b990f5b588a43350d5",
  measurementId: "G-TJH9MJCZHC"
};

if (typeof firebase !== "undefined" && !firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}
const db = typeof firebase !== "undefined" ? firebase.firestore() : null;

// Suite Tab Data
const suiteData = {
  hire: {
    title: "Workcosmo Hire",
    desc: "Full-fledged recruiting command center with embedded Daily.co video interviews, automated Resend .ics invites, mandatory 1–10 HOD scorecards, and built-in offer management.",
    features: [
      "Embedded Daily.co Video Rooms Inside Hire",
      "Mandatory 1–10 HOD Scorecard & HR Progression Lock",
      "Built-in Offer Engine & Token-Gated Profile Share"
    ],
    img: "/src/images/app_recruit.png"
  },
  space: {
    title: "Workcosmo Space",
    desc: "Your company's single identity hub—combining Single Sign-On, real-time team channels, and the dedicated Manager / HOD Email + Passkey Interview Portal.",
    features: [
      "One-Click SSO Across All Workcosmo Apps",
      "Manager & HOD Email + Passkey Interview Room",
      "Live Team Channels & Integrated Support Desk"
    ],
    img: "/src/images/app_share.png"
  },
  ai: {
    title: "Workcosmo AI",
    desc: "OpenRouter-powered workspace intelligence that reads real company context, parses resumes, generates interview questions, and executes HR actions with confirmation.",
    features: [
      "Instant PDF & DOCX Resume Parsing",
      "Slash Commands (/open-jobs, /pending-hod, /schedule)",
      "Respects HOD Progression Locks Automatically"
    ],
    img: "/src/images/app_candidate.png"
  }
};

window.switchTab = function switchTab(tabKey) {
  const data = suiteData[tabKey];
  if (!data) return;

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    const isMatch = (btn.getAttribute("onclick") || "").includes(`'${tabKey}'`);
    btn.classList.toggle("active", isMatch);
  });

  const stage = document.getElementById("tab-content");
  if (!stage) return;
  stage.style.opacity = "0";
  stage.style.transform = "translateY(8px)";

  setTimeout(() => {
    const titleEl = document.getElementById("tab-title");
    const descEl = document.getElementById("tab-desc");
    const imgEl = document.getElementById("tab-img");
    const listEl = document.getElementById("tab-features");

    if (titleEl) titleEl.textContent = data.title;
    if (descEl) descEl.textContent = data.desc;
    if (imgEl) imgEl.src = data.img;
    if (listEl) {
      listEl.innerHTML = data.features
        .map((f) => `<li><i class="fas fa-check-circle"></i> ${f}</li>`)
        .join("");
    }

    stage.style.opacity = "1";
    stage.style.transform = "translateY(0)";
  }, 180);
};

// Custom-Built As You Go Configurator (Zero Disclosed Pricing)
const selectedCapabilities = new Set([
  "Workcosmo Hire ATS",
  "Workcosmo Space SSO",
  "Embedded Daily.co Interviews & HOD Passkeys"
]);

function renderConfiguratorSummary() {
  const listEl = document.getElementById("config-selected-list");
  const ctaEl = document.getElementById("config-cta-btn");
  const scaleEl = document.getElementById("config-team-scale");
  if (!listEl || !ctaEl) return;

  const items = Array.from(selectedCapabilities);
  listEl.innerHTML = items.length
    ? items.map((item) => `<li><i class="fas fa-check"></i> ${item}</li>`).join("")
    : "<li><i class=\"fas fa-sliders\"></i> Select at least one capability</li>";

  const scale = scaleEl ? scaleEl.value : "Growing Team (10–50)";
  const summaryText = `Custom-Built Plan Request — Scale: ${scale} | Capabilities: ${items.join(", ") || "Custom Consultation"}`;
  ctaEl.href = `contact.html?plan=custom&summary=${encodeURIComponent(summaryText)}`;
}

document.addEventListener("DOMContentLoaded", () => {
  // Floating Navbar scroll state & mobile drawer
  const navBar = document.querySelector(".nav-bar");
  const mobileBtn = document.getElementById("nav-mobile-btn");
  if (navBar) {
    window.addEventListener("scroll", () => {
      navBar.classList.toggle("scrolled", window.scrollY > 24);
    });
    mobileBtn?.addEventListener("click", () => {
      navBar.classList.toggle("menu-open");
    });
  }

  // Smooth scroll for same-page anchors
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      navBar?.classList.remove("menu-open");
      const top = target.getBoundingClientRect().top + window.pageYOffset - 96;
      window.scrollTo({ top, behavior: "smooth" });
    });
  });

  // Scroll animations: GSAP ScrollTrigger when present, IntersectionObserver fallback
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reveals = document.querySelectorAll(".reveal");

  if (prefersReduced) {
    reveals.forEach((el) => el.classList.add("active"));
  } else if (typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined") {
    window.gsap.registerPlugin(window.ScrollTrigger);
    reveals.forEach((el, idx) => {
      window.gsap.fromTo(
        el,
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          delay: (idx % 3) * 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true
          }
        }
      );
    });
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  }

  // Interactive Workflow Stepper
  const workflowSteps = document.querySelectorAll(".workflow-step");
  workflowSteps.forEach((step) => {
    step.addEventListener("click", () => {
      workflowSteps.forEach((s) => s.classList.remove("active"));
      step.classList.add("active");
    });
  });

  // Custom Plan Configurator chips
  document.querySelectorAll(".module-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const label = chip.getAttribute("data-capability");
      if (!label) return;
      chip.classList.toggle("selected");
      if (chip.classList.contains("selected")) {
        selectedCapabilities.add(label);
      } else {
        selectedCapabilities.delete(label);
      }
      renderConfiguratorSummary();
    });
  });
  document.getElementById("config-team-scale")?.addEventListener("change", renderConfiguratorSummary);
  renderConfiguratorSummary();

  // Contact Form Pre-fill & Firestore Submission
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    const params = new URLSearchParams(window.location.search);
    const summary = params.get("summary");
    const msgField = contactForm.querySelector('textarea[name="message"]');
    if (summary && msgField && !msgField.value) {
      msgField.value = summary;
    }

    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const banner = document.getElementById("contact-form-banner");
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending Request...";
      if (banner) {
        banner.className = "form-banner";
        banner.textContent = "";
      }

      const formData = new FormData(contactForm);
      const messageData = {
        name: formData.get("name"),
        email: formData.get("email"),
        company_size: formData.get("company_size"),
        message: formData.get("message"),
        timestamp: firebase.firestore.FieldValue.serverTimestamp(),
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
      };

      try {
        if (!db) throw new Error("Database not initialized");
        await db.collection("contact_messages").add(messageData);
        contactForm.reset();
        if (banner) {
          banner.className = "form-banner success";
          banner.textContent = "Request received! Our onboarding team will design your custom Workcosmo workspace and reach out shortly.";
        }
      } catch (error) {
        console.error("Contact Form Error:", error);
        if (banner) {
          banner.className = "form-banner error";
          banner.textContent = "Could not submit right now. Please email sales.workcosmo.in@gmail.com.";
        }
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    });
  }
});
