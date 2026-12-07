/**
 * JAVASCRIPT LOGIC - WEBSITE LAPORAN PRAKTIK KERJA LAPANGAN (PKL)
 * Mode: Multi-Page (1 BAB 1 Halaman)
 * Siswa: Febrian Jiwa Pratama (Teknik Komputer Dan Jaringan - SMKN 8 Malang)
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. DYNAMIC YEAR
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. MOBILE NAVIGATION TOGGLE
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      navToggle.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.classList.remove('active');
      });
    });
  }

  // 3. MULTI-PAGE ACTIVE STATE HIGHLIGHT
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // 4. ANIMATED METRICS COUNTER (Untuk Halaman Beranda)
  const counters = document.querySelectorAll('.counter');
  let countersAnimated = false;

  const animateCounters = () => {
    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const duration = 1800; // ms
      const startTime = performance.now();

      const updateCount = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // EaseOutQuart
        const ease = 1 - Math.pow(1 - progress, 4);
        const currentVal = Math.floor(ease * target);
        
        counter.textContent = currentVal;

        if (progress < 1) {
          requestAnimationFrame(updateCount);
        } else {
          counter.textContent = target;
        }
      };

      requestAnimationFrame(updateCount);
    });
  };

  const metricsSection = document.querySelector('.metrics-grid');
  if (metricsSection && counters.length > 0) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !countersAnimated) {
          countersAnimated = true;
          animateCounters();
        }
      });
    }, { threshold: 0.3 });

    counterObserver.observe(metricsSection);
  }

  // 5. TAB SWITCHER (Khusus Halaman BAB III: Inti PKL)
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  if (tabButtons.length > 0) {
    tabButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetTab = btn.getAttribute('data-tab');

        // Update button active states
        tabButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Update tab contents
        tabContents.forEach(content => {
          content.classList.remove('active');
          if (content.getAttribute('id') === `tab-${targetTab}`) {
            content.classList.add('active');
          }
        });
      });
    });
  }

  // 6. FILTER GALERI FOTO (Khusus Halaman BAB V: Lampiran)
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  if (filterButtons.length > 0) {
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');

        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        galleryItems.forEach(item => {
          const category = item.getAttribute('data-category');
          if (filter === 'all' || category === filter) {
            item.style.display = 'flex';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  // 7. LIGHTBOX MODAL PREVIEW UNTUK FOTO DOKUMENTASI
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxOverlay = document.getElementById('lightboxOverlay');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxVisual = document.getElementById('lightboxVisual');
  const previewBtns = document.querySelectorAll('.btn-preview-lightbox');

  const openLightbox = (title, desc, imgSrc) => {
    if (lightboxTitle) lightboxTitle.textContent = title;
    if (lightboxDesc) lightboxDesc.textContent = desc;
    
    // Tampilkan gambar asli jika ada path img-src
    if (lightboxVisual) {
      if (imgSrc) {
        lightboxVisual.innerHTML = `<img src="${imgSrc}" alt="${title}" class="lightbox-img">`;
      } else {
        lightboxVisual.innerHTML = `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`;
      }
    }

    if (lightboxModal) lightboxModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    if (lightboxModal) lightboxModal.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (previewBtns.length > 0) {
    previewBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const title = btn.getAttribute('data-img-title');
        const desc = btn.getAttribute('data-img-desc');
        const imgSrc = btn.getAttribute('data-img-src');
        openLightbox(title, desc, imgSrc);
      });
    });
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxOverlay) lightboxOverlay.addEventListener('click', closeLightbox);

  // 8. PROJECT DETAIL MODAL (Khusus Halaman BAB III: Inti PKL)
  const projectModal = document.getElementById('projectModal');
  const projectOverlay = document.getElementById('projectOverlay');
  const projectClose = document.getElementById('projectClose');
  const projectModalBody = document.getElementById('projectModalBody');
  const projectBtns = document.querySelectorAll('.open-modal-btn');

  const projectDetails = {
    '1': {
      title: 'Sistem Manajemen Aset IT & Inventaris Kantor',
      category: 'Infrastruktur & Manajemen Aset',
      tech: ['Laravel 10', 'MySQL 8.0', 'Barcode Scanner', 'Bootstrap 5', 'DomPDF'],
      desc: 'Sistem informasi berbasis web yang mengintegrasikan pencatatan perangkat keras komputer, monitor, switch, dan printer dengan penomoran barcode fisik.',
      features: [
        'Pencatatan spesifikasi teknis komputer karyawan (Processor, RAM, SSD, Mac Address)',
        'Generate Barcode & QR Code otomatis untuk label stiker fisik perangkat',
        'Pencatatan riwayat servis berkala dan masa garansi perangkat keras',
        'Ekspor rekapitulasi data aset bulanan ke format PDF & Excel'
      ],
      role: 'IT Support & Asset Admin (Input data aset fisik, verifikasi nomor serial/MAC address, dan pembuatan label barcode).'
    },
    '2': {
      title: 'Konfigurasi Hotspot Enterprise & Captive Portal',
      category: 'Network Engineering & Infrastructure',
      tech: ['MikroTik RouterOS', 'Captive Portal HTML/CSS', 'User Manager', 'VLAN 802.1Q'],
      desc: 'Perancangan jaringan nirkabel terisolasi untuk membedakan hak akses internet antara tamu (guest) dan staf kantor demi menjaga keamanan transmisi data.',
      features: [
        'Halaman login Captive Portal responsif bergaya glassmorphism dengan loading super cepat',
        'Limitasi kecepatan bandwidth otomatis (2 Mbps untuk tamu, 20 Mbps untuk staf)',
        'Isolasi trafik tamu agar tidak dapat mengakses server internal kantor (VLAN isolation)',
        'Sistem voucher otomatis dengan masa aktif berbasis waktu'
      ],
      role: 'Network Technician (Setup VLAN di switch, konfigurasi hotspot MikroTik, dan kustomisasi halaman login).'
    },
    '3': {
      title: 'Service Monitoring Server & Bot Presensi Otomatis',
      category: 'Server Automation & Alerting',
      tech: ['Linux Ubuntu Server', 'Bash Script', 'Telegram Bot API', 'Node.js', 'Cron Job'],
      desc: 'Layanan pemantauan kesehatan server otomatis yang mengirimkan notifikasi instan jika terjadi downtime atau pemakaian sumber daya melebihi ambang batas.',
      features: [
        'Pemeriksaan rutin setiap 5 menit untuk status port web server, database, dan router',
        'Pengiriman notifikasi darurat instan ke grup Telegram tim IT saat server offline',
        'Laporan rekapitulasi utilisasi RAM dan CPU harian setiap pukul 17.00 WIB',
        'Sinkronisasi notifikasi presensi kedatangan siswa magang secara terjadwal'
      ],
      role: 'Server Assistant (Pembuatan skrip bash monitoring, pendaftaran bot Telegram, dan pengaturan crontab).'
    }
  };

  const openProjectModal = (projectId) => {
    const data = projectDetails[projectId];
    if (!data || !projectModalBody) return;

    projectModalBody.innerHTML = `
      <div style="margin-bottom: 1.5rem;">
        <span style="font-size: 0.75rem; text-transform: uppercase; color: var(--accent-cyan); font-weight: 700; letter-spacing: 0.05em;">${data.category}</span>
        <h2 style="font-family: var(--font-heading); font-size: 1.6rem; color: var(--text-primary); margin: 0.4rem 0 0.8rem;">${data.title}</h2>
        <p style="font-size: 0.95rem; color: var(--text-muted); line-height: 1.6;">${data.desc}</p>
      </div>

      <div style="margin-bottom: 1.5rem;">
        <h4 style="font-size: 1rem; color: var(--accent-blue); margin-bottom: 0.6rem;">Fitur Utama yang Dikerjakan:</h4>
        <ul style="list-style: disc; padding-left: 1.25rem; font-size: 0.9rem; color: var(--text-muted); line-height: 1.7;">
          ${data.features.map(f => `<li>${f}</li>`).join('')}
        </ul>
      </div>

      <div style="margin-bottom: 1.5rem; background: rgba(10, 18, 36, 0.7); padding: 1rem; border-radius: var(--radius-sm); border: 1px solid var(--border-glass);">
        <h4 style="font-size: 0.9rem; color: var(--accent-cyan); margin-bottom: 0.3rem;">Peran Praktikan:</h4>
        <p style="font-size: 0.88rem; color: var(--text-primary);">${data.role}</p>
      </div>

      <div>
        <h4 style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 0.6rem;">Teknologi & Perangkat:</h4>
        <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
          ${data.tech.map(t => `<span style="font-size: 0.75rem; padding: 0.25rem 0.65rem; background: rgba(245, 158, 11, 0.12); border: 1px solid rgba(245, 158, 11, 0.30); border-radius: 4px; color: var(--accent-cyan); font-weight: 500;">${t}</span>`).join('')}
        </div>
      </div>
    `;

    if (projectModal) projectModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeProjectModal = () => {
    if (projectModal) projectModal.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (projectBtns.length > 0) {
    projectBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const pid = btn.getAttribute('data-project');
        openProjectModal(pid);
      });
    });
  }

  if (projectClose) projectClose.addEventListener('click', closeProjectModal);
  if (projectOverlay) projectOverlay.addEventListener('click', closeProjectModal);

  // 8b. SKILL DESCRIPTION POPUP (Halaman Kompetensi, skill 1–6)
  const skillModal = document.getElementById('skillModal');
  const skillOverlay = document.getElementById('skillOverlay');
  const skillClose = document.getElementById('skillClose');
  const skillModalKicker = document.getElementById('skillModalKicker');
  const skillModalTitle = document.getElementById('skillModalTitle');
  const skillModalTags = document.getElementById('skillModalTags');
  const skillModalBody = document.getElementById('skillModalBody');
  const skillCards = document.querySelectorAll('.skill-card[data-skill]');
  let lastSkillCard = null;

  const openSkillModal = (card) => {
    if (!skillModal || !skillModalBody) return;

    const id = card.getAttribute('data-skill');
    const title = card.querySelector('.card-title')?.textContent.trim() || '';
    const tags = [...card.querySelectorAll('.tech-tags span')].map((tag) => tag.textContent.trim());
    const template = document.getElementById(`skill-desc-${id}`);

    if (skillModalKicker) skillModalKicker.textContent = `Skill ${id}`;
    if (skillModalTitle) skillModalTitle.textContent = title;
    if (skillModalTags) {
      skillModalTags.innerHTML = tags.map((tag) => `<span>${tag}</span>`).join('');
    }
    skillModalBody.innerHTML = template
      ? template.innerHTML
      : '<p>Deskripsi belum diisi. Tambahkan teks di template skill ini pada file kompetensi.html.</p>';

    lastSkillCard = card;
    skillModal.hidden = false;
    skillModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    if (skillClose) skillClose.focus();
  };

  const closeSkillModal = () => {
    if (!skillModal || !skillModal.classList.contains('active')) return;
    skillModal.classList.remove('active');
    skillModal.hidden = true;
    document.body.style.overflow = '';
    if (lastSkillCard) lastSkillCard.focus();
  };

  skillCards.forEach((card) => {
    card.addEventListener('click', () => openSkillModal(card));
  });

  if (skillClose) skillClose.addEventListener('click', closeSkillModal);
  if (skillOverlay) skillOverlay.addEventListener('click', closeSkillModal);

  // Close modals on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      closeProjectModal();
      closeSkillModal();
    }
  });

  // 9. SCROLL TO TOP BUTTON
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 350) {
      if (scrollTopBtn) scrollTopBtn.classList.add('show');
    } else {
      if (scrollTopBtn) scrollTopBtn.classList.remove('show');
    }
  });

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
});
