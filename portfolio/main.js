/**
 * Raj Srivastava - Cinematic Technical Portfolio Interactive Engine
 * Controls: Custom cursor, Magnetic buttons, Interactive Terminal,
 * Project filtering, Scroll spy, Toast notifications, and Form handling.
 */

document.addEventListener('DOMContentLoaded', () => {
  initCustomCursor();
  initNavbarScrollSpy();
  initMobileMenu();
  initMagneticButtons();
  initTerminalSimulator();
  initProjectFiltering();
  initContactFormAndCopy();
  initScrollReveal();
  initHeroVideoAudio();
  initHologram3DTilt();
});

/* ==========================================================================
   1. Custom Cursor with Lerp Physics & Hover States
   ========================================================================== */
function initCustomCursor() {
  const cursor = document.getElementById('cursor');
  const cursorDot = document.getElementById('cursor-dot');
  if (!cursor || !cursorDot) return;

  // Only activate on fine-pointer devices (desktops/laptops)
  if (!window.matchMedia('(pointer: fine)').matches) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let cursorX = mouseX;
  let cursorY = mouseY;
  let isHovering = false;

  // Track real mouse position
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // Dot snaps immediately
    cursorDot.style.left = `${mouseX}px`;
    cursorDot.style.top = `${mouseY}px`;
  });

  // Smooth lerp animation for the outer ring
  function renderCursor() {
    cursorX += (mouseX - cursorX) * 0.2;
    cursorY += (mouseY - cursorY) * 0.2;

    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;

    requestAnimationFrame(renderCursor);
  }
  requestAnimationFrame(renderCursor);

  // Mouse down / up scale effect
  window.addEventListener('mousedown', () => cursor.classList.add('active'));
  window.addEventListener('mouseup', () => cursor.classList.remove('active'));

  // Attach hover trigger to all interactive targets
  function bindHoverTargets() {
    const hoverTargets = document.querySelectorAll(
      'a, button, input, textarea, .glass-card, .term-chip, .filter-btn, [role="button"]'
    );

    hoverTargets.forEach((el) => {
      el.addEventListener('mouseenter', () => {
        cursor.classList.add('hover');
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('hover');
      });
    });
  }

  bindHoverTargets();

  // Re-bind when DOM updates (e.g., filter or terminal output)
  window.addEventListener('contentUpdated', bindHoverTargets);
}

/* ==========================================================================
   2. Navbar Scroll State & Scroll Spy
   ========================================================================== */
function initNavbarScrollSpy() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
  const sections = document.querySelectorAll('section[id], main[id]');

  function updateNavbar() {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Determine current active section
    let currentId = '';
    const scrollPos = window.scrollY + 200;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute('href').substring(1);
      if (href === currentId) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  window.addEventListener('scroll', updateNavbar, { passive: true });
  updateNavbar();
}

/* ==========================================================================
   3. Mobile Navigation Drawer
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobileNavToggle');
  const drawer = document.getElementById('mobileDrawer');
  const mobileLinks = drawer ? drawer.querySelectorAll('.nav-link') : [];

  if (!toggleBtn || !drawer) return;

  function toggleMenu() {
    const isOpen = drawer.classList.toggle('open');
    toggleBtn.classList.toggle('open');
    toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  toggleBtn.addEventListener('click', toggleMenu);

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (drawer.classList.contains('open')) {
        toggleMenu();
      }
    });
  });

  // Close on Escape key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      toggleMenu();
    }
  });
}

/* ==========================================================================
   4. Magnetic Buttons (Cursor Pull Physics)
   ========================================================================== */
function initMagneticButtons() {
  if (!window.matchMedia('(pointer: fine)').matches) return;

  const magneticEls = document.querySelectorAll('.magnetic-target');

  magneticEls.forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0px, 0px)';
      btn.style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
    });

    btn.addEventListener('mouseenter', () => {
      btn.style.transition = 'none';
    });
  });
}

/* ==========================================================================
   5. Interactive Terminal Simulator
   ========================================================================== */
function initTerminalSimulator() {
  const termBody = document.getElementById('terminalBody');
  const termInput = document.getElementById('termInput');
  const quickChips = document.querySelectorAll('.term-chip');
  if (!termBody || !termInput) return;

  const commands = {
    help: `Available commands:
  • <span class="highlight">whoami</span>    : Display developer identity & status
  • <span class="highlight">about</span>     : Show full bio & development philosophy
  • <span class="highlight">skills</span>    : List technologies & frameworks (Java, Python, React, etc.)
  • <span class="highlight">projects</span>  : Show highlighted works including HackNFact
  • <span class="highlight">interests</span> : Explore creative passions & domains
  • <span class="highlight">education</span> : View academic credentials (MCA @ SMS Varanasi)
  • <span class="highlight">contact</span>   : Get direct contact channels
  • <span class="highlight">clear</span>     : Clear terminal output`,

    whoami: `<span class="cyan">Raj Srivastava</span> — Full-Stack Web Developer, Java & Python Developer, and AI/ML Enthusiast.
Currently pursuing MCA at <span class="highlight">SMS Varanasi</span> (School of Management Sciences).`,

    about: `<span class="cyan">Raj Srivastava</span> is a passionate developer who loves crafting modern, creative, and interactive websites.
Focus: <span class="highlight">Smooth animations, strong UI/UX, and engaging user experiences</span>.
Mission: Continuously learning new technologies, converting creative ideas into functional products, and engineering visually impressive digital experiences.`,

    skills: `Frontend : <span class="highlight">HTML5, CSS3, JavaScript (ES6+), Bootstrap, React.js, UI/UX Design</span>
Backend  : <span class="highlight">Java, Python, C#, ASP.NET MVC, PHP, REST APIs</span>
Database : <span class="highlight">MongoDB, SQL (MySQL, PostgreSQL, MS SQL Server)</span>
Creative : <span class="highlight">AI/ML Fundamentals, Video Editing, Content Creation, Gaming</span>`,

    projects: `Featured Key Works:
1. <span class="highlight">HackNFact</span> — Hacks & facts sharing platform with curated tech insights. (React, JS, Bootstrap, MongoDB/SQL)
2. <span class="highlight">Neural ML Insight Engine</span> — AI/ML predictive analytics & pattern explorer. (Python, Pandas, Scikit-Learn)
3. <span class="highlight">Enterprise MVC Web Portal</span> — Secure business application with relational SQL. (C#, ASP.NET MVC, Java)
4. <span class="highlight">Interactive Motion Experience</span> — 60fps GPU-accelerated spatial glassmorphism portfolio.`,

    interests: `Creative & Technical Passions:
• <span class="highlight">AI/ML Exploration</span> — Machine learning models & intelligent systems
• <span class="highlight">UI/UX Design</span> — Crafting seamless, intuitive digital interactions
• <span class="highlight">Gaming</span> — Interactive game design & mechanics
• <span class="highlight">Content Creation & Video Editing</span> — Visual storytelling & tech tutorials
• <span class="highlight">Social Media & Tech Community</span> — Sharing coding hacks & knowledge`,

    education: `Academic Background:
• <span class="highlight">Master of Computer Applications (MCA)</span> — Current Scholar
  Institution: SMS Varanasi (School of Management Sciences, Varanasi)
  Focus: Advanced Software Engineering, Web Architectures, Database Systems & AI/ML`,

    contact: `Direct Communication:
• Email    : <a href="mailto:rajsrivastava9648@gmail.com" class="cyan">rajsrivastava9648@gmail.com</a>
• Location : Varanasi, India / Remote
• Campus   : SMS Varanasi`
  };

  function executeCommand(rawCmd) {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    // Create prompt line
    const cmdLine = document.createElement('div');
    cmdLine.className = 'term-line';
    cmdLine.innerHTML = `<span class="term-prompt">raj@sms-varanasi:~$</span><span class="term-cmd">${escapeHtml(rawCmd)}</span>`;

    // Create output line
    const outputLine = document.createElement('div');
    outputLine.className = 'term-output';

    if (cmd === 'clear') {
      termBody.innerHTML = '';
      appendWelcomeMessage();
      return;
    } else if (commands[cmd]) {
      outputLine.innerHTML = commands[cmd];
    } else {
      outputLine.innerHTML = `Command not recognized: '<span class="highlight">${escapeHtml(cmd)}</span>'. Type <span class="cyan">'help'</span> for a list of commands.`;
    }

    termBody.appendChild(cmdLine);
    termBody.appendChild(outputLine);
    termBody.scrollTop = termBody.scrollHeight;

    window.dispatchEvent(new CustomEvent('contentUpdated'));
  }

  function appendWelcomeMessage() {
    const welcome = document.createElement('div');
    welcome.className = 'term-output';
    welcome.innerHTML = `RAJ OS [Spatial Horizon Kernel v4.2.0]<br>Developer: <span class="cyan">Raj Srivastava (MCA @ SMS Varanasi)</span><br>Type <span class="cyan">'help'</span> or click the quick action chips below.`;
    termBody.appendChild(welcome);
  }

  termInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const val = termInput.value;
      termInput.value = '';
      executeCommand(val);
    }
  });

  quickChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const cmd = chip.getAttribute('data-cmd');
      if (cmd) executeCommand(cmd);
    });
  });

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (m) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[m]));
  }
}

/* ==========================================================================
   6. Dynamic Project Category Filtering
   ========================================================================== */
function initProjectFiltering() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  if (!filterBtns.length || !projectCards.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

/* ==========================================================================
   7. Contact Form & Clipboard Copy Toast
   ========================================================================== */
function initContactFormAndCopy() {
  const form = document.getElementById('contactForm');
  const toast = document.getElementById('copyToast');
  const copyBtn = document.getElementById('copyEmailBtn');

  // Copy Email to Clipboard
  if (copyBtn && toast) {
    copyBtn.addEventListener('click', async (e) => {
      e.preventDefault();
      const email = 'rajsrivastava9648@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        showToast('Email copied to clipboard!');
      } catch {
        showToast('rajsrivastava9648@gmail.com');
      }
    });
  }

  function showToast(message) {
    if (!toast) return;
    const msgEl = toast.querySelector('.toast-msg');
    if (msgEl) msgEl.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3500);
  }

  // Handle Contact Form Submit Simulation
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = form.querySelector('.btn-submit');
      const originalText = submitBtn.innerHTML;

      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg class="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <circle cx="12" cy="12" r="10" stroke-width="3" stroke-dasharray="32" stroke-linecap="round" />
        </svg>
        <span>Transmitting Message...</span>
      `;

      setTimeout(() => {
        submitBtn.innerHTML = `
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          <span>Message Transmitted!</span>
        `;
        showToast('Message transmitted successfully! I will reply shortly.');
        form.reset();

        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
        }, 3000);
      }, 1200);
    });
  }
}

/* ==========================================================================
   8. Scroll Reveal Animations via Intersection Observer
   ========================================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  if (!revealElements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   9. Hero Video Sound & User Click Playback Management
   ========================================================================== */
function initHeroVideoAudio() {
  const video = document.getElementById('heroVideo');
  const splash = document.getElementById('entrySplash');
  const enterBtn = document.getElementById('enterSiteBtn');
  const audioBtn = document.getElementById('audioToggleBtn');
  if (!video) return;

  // Enforce NO autoplay - strictly wait for user click to play
  video.autoplay = false;
  video.loop = false;
  video.pause();

  // Dynamic Loading Progress Animation on Splash Screen
  const progressFill = document.getElementById('splashProgressFill');
  const counterVal = document.getElementById('splashCounterVal');
  const statusText = document.getElementById('splashStatusText');

  let currentProgress = 0;
  const statusStages = [
    { at: 25, text: "INITIALIZING AUDIO KERNEL..." },
    { at: 55, text: "CALIBRATING 60FPS GRAPHICS..." },
    { at: 85, text: "BUFFERING MEDIA PIPELINE..." },
    { at: 100, text: "SYSTEM READY // CLICK TO ENGAGE" }
  ];

  const progressInterval = setInterval(() => {
    if (currentProgress >= 100) {
      clearInterval(progressInterval);
      if (statusText) statusText.textContent = "SYSTEM READY // CLICK TO ENGAGE";
      return;
    }
    currentProgress += Math.floor(Math.random() * 9) + 4;
    if (currentProgress > 100) currentProgress = 100;

    if (progressFill) progressFill.style.width = `${currentProgress}%`;
    if (counterVal) counterVal.textContent = `${currentProgress}%`;

    const currentStage = statusStages.find(s => currentProgress <= s.at) || statusStages[statusStages.length - 1];
    if (statusText && currentStage) statusText.textContent = currentStage.text;
  }, 60);

  function syncButtonState() {
    if (!audioBtn) return;
    if (video.ended) {
      audioBtn.innerHTML = `
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="1 4 1 10 7 10"></polyline>
          <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path>
        </svg>
        <span>Replay Video</span>
      `;
      audioBtn.classList.add('ended');
      audioBtn.classList.remove('active');
    } else if (!video.paused) {
      audioBtn.innerHTML = `
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="6" y="4" width="4" height="16"></rect>
          <rect x="14" y="4" width="4" height="16"></rect>
        </svg>
        <span>Pause Video</span>
      `;
      audioBtn.classList.add('active');
      audioBtn.classList.remove('ended');
    } else {
      audioBtn.innerHTML = `
        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
          <polygon points="5 3 19 12 5 21 5 3"></polygon>
        </svg>
        <span>Play Video</span>
      `;
      audioBtn.classList.remove('active', 'ended');
    }
  }

  // Hook playback state changes
  video.addEventListener('play', syncButtonState);
  video.addEventListener('pause', syncButtonState);
  video.addEventListener('ended', syncButtonState);

  // Toggle playback function triggered ONLY on user click
  function toggleVideoPlayback() {
    if (video.ended) {
      video.currentTime = 0;
      video.muted = false;
      video.volume = 1.0;
      video.play().catch(err => console.warn(err));
    } else if (video.paused) {
      video.muted = false;
      video.volume = 1.0;
      video.play().catch(err => console.warn(err));
    } else {
      video.pause();
    }
  }

  // Action to enter website with unmuted video
  function enterWithSound() {
    clearInterval(progressInterval);
    if (splash) {
      splash.classList.add('hidden');
    }
    video.muted = false;
    video.volume = 1.0;
    video.currentTime = 0;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        syncButtonState();
      }).catch((err) => {
        console.warn("Audio playback gesture needed:", err);
      });
    }
  }

  if (enterBtn) {
    enterBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      enterWithSound();
    });
  }

  if (splash) {
    splash.addEventListener('click', enterWithSound);
  }

  // Toggle button click handler (plays or pauses video with click)
  if (audioBtn) {
    audioBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleVideoPlayback();
    });
  }

  // Ensure initial button state reflects paused video
  syncButtonState();
}

/* ==========================================================================
   10. Neo-Futuristic Spatial Horizon: 3D Hologram Tilt Physics
   ========================================================================== */
function initHologram3DTilt() {
  if (!window.matchMedia('(pointer: fine)').matches) return;

  const tiltTargets = document.querySelectorAll(
    '.project-card, .skill-card, .about-text-card, .contact-info-card, .contact-form-card, .hud-pill'
  );

  tiltTargets.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;

      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s ease-out';
      setTimeout(() => {
        card.style.transition = '';
      }, 500);
    });
  });
}
