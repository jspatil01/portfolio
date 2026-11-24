// assets/js/main.js

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // 1. Theme Management (Light / Dark Mode with LocalStorage)
  const themeToggle = document.getElementById('theme-toggle');
  const html = document.documentElement;

  // Check saved theme or system preference
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (savedTheme === 'light') {
    html.classList.remove('dark');
  } else if (savedTheme === 'dark' || prefersDark) {
    html.classList.add('dark');
  } else {
    // Default to dark for slick developer vibe
    html.classList.add('dark');
  }

  themeToggle?.addEventListener('click', () => {
    html.classList.toggle('dark');
    const isDark = html.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    
    // Re-create icons to adjust sun/moon visibility
    if (window.lucide) {
      window.lucide.createIcons();
    }
  });

  // 2. Mobile Drawer Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  mobileMenuBtn?.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  // Close mobile menu when a nav link is clicked
  const mobileLinks = mobileMenu?.querySelectorAll('a');
  mobileLinks?.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  });

  // 3. Interactive API Showcase Tabs
  const apiTabs = document.querySelectorAll('.api-tab');
  const tabContents = {
    mcp: document.getElementById('content-mcp'),
    hosting: document.getElementById('content-hosting'),
    tickets: document.getElementById('content-tickets')
  };

  apiTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-tab');

      // Update button styles
      apiTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      // Update contents
      Object.keys(tabContents).forEach(key => {
        if (tabContents[key]) {
          if (key === target) {
            tabContents[key].classList.remove('hidden');
            tabContents[key].classList.add('block');
          } else {
            tabContents[key].classList.remove('block');
            tabContents[key].classList.add('hidden');
          }
        }
      });
    });
  });

  // 4. Quick Copy Email with Toast Notification
  const copyBtn = document.getElementById('quick-copy-email');
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');
  const emailToCopy = 'patiljayashree208@gmail.com';

  function showToast(message) {
    if (!toast) return;
    toastMessage.textContent = message;
    toast.classList.remove('translate-y-16', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');

    setTimeout(() => {
      toast.classList.remove('translate-y-0', 'opacity-100');
      toast.classList.add('translate-y-16', 'opacity-0');
    }, 3000);
  }

  copyBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(emailToCopy);
      showToast('patiljayashree208@gmail.com copied to clipboard!');
    } catch (err) {
      // Fallback
      showToast('Contact: ' + emailToCopy);
    }
  });

  // 5. Contact Form Handler (Opens pre-filled mailto client cleanly)
  const contactForm = document.getElementById('contact-form');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const senderEmail = document.getElementById('sender-email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    const fullSubject = encodeURIComponent(`[Portfolio Contact] ${subject} - from ${name}`);
    const bodyContent = encodeURIComponent(
      `Hello Jayshree,\n\n${message}\n\nFrom: ${name}\nEmail: ${senderEmail}`
    );

    window.location.href = `mailto:patiljayashree208@gmail.com?subject=${fullSubject}&body=${bodyContent}`;
    showToast('Launching your email client...');
  });
});
