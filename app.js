const PROJECTS = [
  {
    id: "altius-hospital",
    category: "enterprise",
    categoryLabel: "PT Centrin Online Prima",
    title: "Altius Hospital",
    location: "West Jakarta",
    period: "Sep 2026 – Present",
    type: "Enterprise Network",
    summary: "Building high-availability enterprise-scale hospital network infrastructure from rollout through live operations.",
    stack: ["High Availability", "Enterprise Switching", "Field Supervision"],
    image: "./assets/project-altius.jpg",
    bullets: [
      "Building enterprise-scale network infrastructure designed for high availability.",
      "Directing field technicians and overseeing installation and configuration.",
      "Aiming for a stable rollout that adheres to the network plan."
    ]
  },
  {
    id: "mandaya-hospital",
    category: "enterprise",
    categoryLabel: "PT Centrin Online Prima",
    title: "Mandaya Hospital (3-Site Tender)",
    location: "Karawang, South Jakarta & Tangerang",
    period: "Mar 2025",
    type: "Campus Architecture",
    summary: "Designed an implementation-ready enterprise network architecture for a three-site hospital tender proposal.",
    stack: ["Multi-Site Campus", "Tender Design", "Architecture Plan"],
    image: "./assets/project-mandaya.png",
    bullets: [
      "Designed the enterprise network architecture for a three-site tender proposal.",
      "Collaborated with the drafter on the architecture plan and with the IT Manager on the implementation plan.",
      "Produced an implementation-ready campus design aligned with the network plan."
    ]
  },
  {
    id: "sawo-residencial",
    category: "enterprise",
    categoryLabel: "PT Centrin Online Prima",
    title: "Sawo Residencial",
    location: "Central Jakarta",
    period: "Dec 2024 – Jan 2025",
    type: "Segmented Wi-Fi & Switching",
    summary: "Deployed a mid-scale MikroTik and Aruba Instant On network with 25 APs and 10 switches, segmented for entertainment and work.",
    stack: ["MikroTik", "25 Aruba Instant On APs", "10 Switches", "VLAN"],
    image: "./assets/project-sawo.jpg",
    bullets: [
      "Deployed a mid-scale MikroTik and Aruba Instant On network with 25 access points and 10 switches, segmented into separate entertainment and work networks.",
      "Guided technicians to ensure the build matched the original design and user requirements.",
      "Delivered live services that match the original design and configuration."
    ]
  },
  {
    id: "hotel-millennium",
    category: "enterprise",
    categoryLabel: "PT Centrin Online Prima",
    title: "Hotel Millennium",
    location: "Central Jakarta",
    period: "Oct 2024 – Nov 2024",
    type: "Back-Office Core Upgrade",
    summary: "Upgraded hospitality back-office infrastructure with FortiGate firewalls and Aruba CX 6300 switches across four coordinating parties.",
    stack: ["FortiGate Firewalls", "Aruba CX 6300", "Corporate IT Sync"],
    image: "./assets/project-millennium.png",
    bullets: [
      "Upgraded back-office infrastructure with FortiGate firewalls and Aruba CX 6300 switches.",
      "Coordinated four parties: technicians, vendors, the IT Manager, and the Singapore corporate IT team.",
      "Completed the upgrade within two months, restoring service for daily operations."
    ]
  },
  {
    id: "pt-barataguna",
    category: "personal",
    categoryLabel: "Personal Project",
    title: "PT Barataguna Indoganesha",
    location: "Central Jakarta",
    period: "Mar 2026 – Apr 2026",
    type: "Enterprise Office Network",
    summary: "Built and handed over an enterprise office network powered by MikroTik routers, 27 Aruba Instant On APs, and Instant On switches.",
    stack: ["MikroTik Routers", "27 Aruba APs", "Instant On Switches"],
    image: "./assets/project-barataguna.png",
    bullets: [
      "Built an enterprise network using MikroTik routers, 27 Aruba Instant On access points, and Instant On switches.",
      "Handed over within two months with reliable performance."
    ]
  },
  {
    id: "permata-hijau",
    category: "personal",
    categoryLabel: "Personal Project",
    title: "Permata Hijau Residencial",
    location: "South Jakarta",
    period: "Jan 2026 – Feb 2026",
    type: "UniFi Wi-Fi 7 & CCTV",
    summary: "Installed MikroTik routing, 22 Ubiquiti UniFi U7 Pro Max access points, 20 Reolink CCTV cameras, and UniFi USW switches.",
    stack: ["MikroTik", "22 UniFi U7 Pro Max", "20 Reolink CCTV", "UniFi USW"],
    image: "./assets/project-permata.png",
    bullets: [
      "Installed MikroTik routers, 22 Ubiquiti UniFi U7 Pro Max access points, 20 Reolink CCTV cameras, and UniFi USW switches.",
      "Delivered dependable connectivity for the residence."
    ]
  }
];

const EXPERIENCE = [
  {
    role: "Technical Project Engineer (Permanent)",
    company: "PT Centrin Online Prima • South Jakarta, DKI Jakarta",
    period: "Sep 2026 – Present",
    bullets: [
      "Deliver network and service projects end to end, from planning to handover.",
      "Plan, install, configure, and troubleshoot switches, firewalls, and wireless devices.",
      "Supervise field technicians and vendors to ensure work meets technical specifications.",
      "Liaise with internal teams and stakeholders to meet project deadlines.",
      "Monitor infrastructure performance and resolve technical issues to maintain service continuity.",
      "Deploy and maintain internet, IPTV, and VoIP services."
    ]
  },
  {
    role: "Onsite Engineer (Permanent)",
    company: "PT Centrin Online Prima • South Jakarta, DKI Jakarta",
    period: "Mar 2024 – Sep 2026",
    bullets: [
      "Delivered managed services across four properties: Grande Valore, Swiss-Belresidences Kalibata, Woodland Park Residences, and SOHO.",
      "Maintained infrastructure at all four sites through scheduled preventive maintenance.",
      "Inspected IPTV systems and PBX servers on a regular schedule.",
      "Set up network devices and supporting equipment."
    ]
  },
  {
    role: "NOC Field Engineer (Contract)",
    company: "PT Telemedia Komunikasi Pratama • South Jakarta, DKI Jakarta",
    period: "Feb 2023 – Mar 2024",
    bullets: [
      "Resolved Fiber-to-the-Home (FTTH) customer faults and Point of Presence (POP) device issues.",
      "Activated FTTH customers through the Optical Line Terminal (OLT).",
      "Installed field devices and serviced them during maintenance visits.",
      "Provided technical support and compiled daily reports."
    ]
  },
  {
    role: "Network Operations Center (NOC) Intern",
    company: "PT Wahana Internet Nusantara • Karawang, West Java",
    period: "Oct 2022 – Jan 2023",
    bullets: [
      "Troubleshot FTTH, wireless, and priority-client issues, and handled tickets in the ticketing system.",
      "Monitored FTTH clients, servers, distribution links, POPs, and RTRWnet using Nagios, Telegram, and email alerts; graphed traffic in MRTG.",
      "Provisioned wireless clients and configured radios for Point-to-Multipoint (PTMP) links.",
      "Changed customer service packages and mapped coverage areas using ISP Design.",
      "Audited core routers and upstream bandwidth; performed modem quality control and device testing.",
      "Prepared performance metrics reports."
    ]
  }
];

const CERTIFICATIONS = [
  {
    vendor: "Cisco Systems, Inc.",
    name: "CCNA 200-301",
    label: "Certificate No.",
    id: "3d72f160-71ab-425c-85a2-9323b4b59056"
  },
  {
    vendor: "Juniper Networks",
    name: "JNCIA-Junos",
    label: "Credential ID",
    id: "a6b39d6765344aed93b4431468380de5"
  },
  {
    vendor: "MikroTik",
    name: "MTCNA",
    label: "Certificate No.",
    id: "2502NA4670"
  },
  {
    vendor: "MikroTik",
    name: "MTCRE",
    label: "Certificate No.",
    id: "2607RE0451"
  }
];

const SKILLS = [
  {
    group: "Devices & Vendors",
    items: ["MikroTik", "Cisco Routers & Switches", "Juniper", "Aruba Switches", "FortiGate", "Ubiquiti UniFi"]
  },
  {
    group: "Routing & Switching",
    items: ["Static Routing", "OSPF", "EIGRP", "IS-IS", "BGP", "Core Routing", "VLAN", "Switching"]
  },
  {
    group: "Networking",
    items: ["Network Planning", "Installation & Troubleshooting", "IP Subnetting", "IPv6 Addressing", "DNS", "VPN Tunneling", "Network Topology"]
  },
  {
    group: "Infrastructure & Services",
    items: ["Fiber Optics (FTTH / OLT)", "Wireless Radio Links (PTMP)", "Triple-Play (Internet, IPTV, VoIP)", "Customer Service"]
  },
  {
    group: "Software & Tools",
    items: ["Python", "Flask", "Debian", "Ubuntu", "Virtualization", "ISP Design Tools", "Zabbix", "Nagios", "MRTG"]
  },
  {
    group: "Soft Skills",
    items: ["Communication", "Time Management", "Project Management", "Team Management"]
  }
];

const COURSES = [
  { name: "Mastering BGP Routing", provider: "Aguna Course", period: "Mar 2025 – Apr 2025" },
  { name: "Juniper JNCIA-Junos", provider: "Aguna Course", period: "Oct 2024 – Dec 2024" },
  { name: "Cisco CCNA 200-301 Superlab", provider: "Aguna Course", period: "Dec 2023 – Jan 2024" },
  { name: "Cisco CCNA 200-301", provider: "Aguna Course", period: "Jul 2023 – Sep 2023" },
  { name: "Mastering Network Automation with Python", provider: "Aguna Course", period: "Jun 2023 – Aug 2023" },
  { name: "Debian and Ubuntu Server Administration", provider: "Aguna Course", period: "Mar 2023 – May 2023" }
];

function createProjectVisual(project) {
  return `<img src="${project.image}" alt="${project.title} — ${project.type}" class="project-cover-img" loading="lazy" />`;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

async function copyText(text, label) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`Copied ${label || text}`);
  } catch {
    showToast(`Copy: ${text}`);
  }
}

function renderProjects(filter = "all") {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;

  const filtered = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  grid.innerHTML = filtered
    .map(
      (project) => `
      <article class="project-card" data-project-id="${project.id}" tabindex="0" role="button" aria-label="Inspect ${project.title}">
        <div class="project-cover">
          ${createProjectVisual(project)}
          <span class="project-tag-badge">${project.location}</span>
        </div>
        <div class="project-body">
          <div class="project-meta">
            <span>${project.type}</span>
            <span>·</span>
            <span>${project.period}</span>
          </div>
          <h3 class="project-title">${project.title}</h3>
          <p class="project-summary">${project.summary}</p>
          <div class="project-footer-row">
            <div class="project-stack-chips">
              ${project.stack.map((item) => `<span class="stack-chip">${item}</span>`).join("")}
            </div>
            <span class="project-inspect-link">Inspect →</span>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  grid.querySelectorAll(".project-card").forEach((card) => {
    const open = () => openProjectModal(card.dataset.projectId);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
}

function renderExperience() {
  const list = document.getElementById("experienceList");
  if (!list) return;
  list.innerHTML = EXPERIENCE.map(
    (item) => `
    <article class="exp-card">
      <div class="exp-top">
        <h3 class="exp-role">${item.role}</h3>
        <span class="exp-period">${item.period}</span>
      </div>
      <div class="exp-company">${item.company}</div>
      <ul class="exp-bullets">
        ${item.bullets.map((b) => `<li>${b}</li>`).join("")}
      </ul>
    </article>
  `
  ).join("");
}

function renderCredentials() {
  const certsGrid = document.getElementById("certsGrid");
  if (certsGrid) {
    certsGrid.innerHTML = CERTIFICATIONS.map(
      (cert) => `
      <article class="cert-card">
        <div>
          <span class="cert-vendor">${cert.vendor}</span>
          <h3 class="cert-name">${cert.name}</h3>
        </div>
        <button type="button" class="cert-id-btn" data-copy="${cert.id}" title="Click to copy ${cert.label}">
          <span class="cert-id-text">${cert.label}: ${cert.id}</span>
          <span>Copy</span>
        </button>
      </article>
    `
    ).join("");
  }

  const skillsList = document.getElementById("skillsList");
  if (skillsList) {
    skillsList.innerHTML = SKILLS.map(
      (group) => `
      <div>
        <div class="skill-group-title">${group.group}</div>
        <div class="skill-tags">
          ${group.items.map((tag) => `<span class="skill-tag">${tag}</span>`).join("")}
        </div>
      </div>
    `
    ).join("");
  }

  const coursesList = document.getElementById("coursesList");
  if (coursesList) {
    coursesList.innerHTML = COURSES.map(
      (course) => `
      <div class="course-item">
        <div>
          <span class="course-name">${course.name}</span>
          <span class="course-provider">${course.provider}</span>
        </div>
        <span class="course-date">${course.period}</span>
      </div>
    `
    ).join("");
  }
}

function openProjectModal(projectId) {
  const project = PROJECTS.find((p) => p.id === projectId);
  const modal = document.getElementById("projectModal");
  if (!project || !modal) return;

  document.getElementById("modalMeta").textContent = `${project.categoryLabel} · ${project.location} · ${project.period}`;
  document.getElementById("modalTitle").textContent = project.title;
  document.getElementById("modalCover").innerHTML = createProjectVisual(project);
  document.getElementById("modalSummary").textContent = project.summary;
  document.getElementById("modalSpecs").innerHTML = project.stack
    .map((s) => `<span class="stack-chip">${s}</span>`)
    .join("");
  document.getElementById("modalBullets").innerHTML = project.bullets
    .map((b) => `<li>${b}</li>`)
    .join("");

  modal.hidden = false;
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  const modal = document.getElementById("projectModal");
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function initResizableHeroFrame() {
  const frame = document.getElementById("heroFrame");
  const readout = document.getElementById("frameDimensions");
  if (!frame || !readout) return;

  const updateReadout = () => {
    const rect = frame.getBoundingClientRect();
    readout.textContent = `${Math.round(rect.width)} × ${Math.round(rect.height)}`;
  };
  updateReadout();
  window.addEventListener("resize", updateReadout);

  let startX = 0;
  let startWidth = 0;
  let activeDir = "";

  const onPointerMove = (e) => {
    if (!activeDir) return;
    const dx = e.clientX - startX;
    const delta = activeDir.includes("e") ? dx : -dx;
    const nextWidth = Math.max(290, Math.min(520, startWidth + delta));
    frame.style.maxWidth = `${nextWidth}px`;
    frame.style.width = `${nextWidth}px`;
    updateReadout();
  };

  const onPointerUp = () => {
    if (!activeDir) return;
    activeDir = "";
    frame.classList.remove("is-resizing");
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerup", onPointerUp);
  };

  frame.querySelectorAll(".resize-handle").forEach((handle) => {
    handle.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      activeDir = handle.dataset.handle || "se";
      startX = e.clientX;
      startWidth = frame.getBoundingClientRect().width;
      frame.classList.add("is-resizing");
      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", onPointerUp);
    });
  });

  const zoomBtn = document.getElementById("dockZoomBtn");
  if (zoomBtn) {
    zoomBtn.addEventListener("click", () => {
      frame.style.width = "100%";
      frame.style.maxWidth = "440px";
      updateReadout();
      window.scrollTo({ top: 0, behavior: "smooth" });
      showToast("Canvas zoom reset to 100%");
    });
  }
}

function initDockAndShortcuts() {
  const dockItems = Array.from(document.querySelectorAll(".dock-item"));
  const sections = dockItems
    .map((item) => document.getElementById(item.dataset.section))
    .filter(Boolean);

  const setActive = (id) => {
    dockItems.forEach((item) => {
      item.classList.toggle("active", item.dataset.section === id);
    });
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -50% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  const shortcutMap = { h: "home", w: "work", a: "about", s: "credentials", c: "contact" };
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProjectModal();
      return;
    }
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;

    const targetId = shortcutMap[e.key.toLowerCase()];
    if (targetId) {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        setActive(targetId);
      }
    }
  });
}

function initScrollReveal() {
  const reveals = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  reveals.forEach((el) => observer.observe(el));
}

function initTypingRole() {
  const textEl = document.getElementById("typedRoleText");
  const caretEl = document.getElementById("typingCaret");
  const cursorEl = document.getElementById("typingCursor");
  if (!textEl) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const roles = [
    "Network Engineer",
    "Project Engineer",
    "NOC Field Engineer",
    "Network Architect"
  ];

  let roleIndex = 0;
  let charIndex = roles[0].length;
  let isDeleting = true;

  const setActiveState = (active) => {
    caretEl?.classList.toggle("is-typing", active);
    cursorEl?.classList.toggle("is-typing", active);
  };

  const tick = () => {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      setActiveState(true);
      charIndex = Math.max(0, charIndex - 1);
      textEl.textContent = currentRole.slice(0, charIndex);

      if (charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setActiveState(false);
        setTimeout(tick, 320);
        return;
      }
      setTimeout(tick, 38);
    } else {
      setActiveState(true);
      charIndex = Math.min(currentRole.length, charIndex + 1);
      textEl.textContent = currentRole.slice(0, charIndex);

      if (charIndex === currentRole.length) {
        isDeleting = true;
        setActiveState(false);
        setTimeout(tick, 2100);
        return;
      }
      const jitter = 55 + Math.floor(Math.random() * 35);
      setTimeout(tick, jitter);
    }
  };

  // Pause briefly on initial load, then start live typing loop
  setTimeout(tick, 1400);
}

function initJakartaClock() {
  const el = document.getElementById("jakartaClock");
  if (!el) return;
  const update = () => {
    try {
      const time = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Jakarta",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).format(new Date());
      el.textContent = `${time} in Jakarta (WIB)`;
    } catch {
      el.textContent = "Jakarta, Indonesia";
    }
  };
  update();
  setInterval(update, 30000);
}

document.addEventListener("DOMContentLoaded", () => {
  renderProjects("all");
  renderExperience();
  renderCredentials();
  initResizableHeroFrame();
  initDockAndShortcuts();
  initScrollReveal();
  initTypingRole();
  initJakartaClock();

  // Project filter buttons
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects(btn.dataset.filter);
    });
  });

  // Copy buttons (email, phone, cert IDs)
  document.addEventListener("click", (e) => {
    const copyBtn = e.target.closest("[data-copy]");
    if (copyBtn) {
      copyText(copyBtn.dataset.copy, copyBtn.dataset.copy);
    }
  });

  // Modal close handlers
  document.getElementById("modalCloseBtn")?.addEventListener("click", closeProjectModal);
  document.getElementById("projectModal")?.addEventListener("click", (e) => {
    if (e.target.id === "projectModal") closeProjectModal();
  });
});
