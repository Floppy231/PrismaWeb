import './style.css'

document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const rayGlow = document.querySelector('.ray-glow');
  const rayCore = document.querySelector('.ray-core');
  
  const fLT = document.querySelector('.f-lt');
  const fRT = document.querySelector('.f-rt');
  const fLB = document.querySelector('.f-lb');
  const fRB = document.querySelector('.f-rb');
  
  const shardsExtra = document.querySelectorAll('.shard-extra');
  const spectrumCone = document.querySelector('.spectrum-cone');
  const spectrumGlass = document.querySelector('.spectrum-glass');

  // Animation Sequence
  
  // 1. Ray shoots in fast
  setTimeout(() => {
    rayGlow.style.transition = 'stroke-dashoffset 0.4s cubic-bezier(0.85, 0, 0.15, 1)';
    rayGlow.style.strokeDashoffset = '0';
    rayCore.style.transition = 'stroke-dashoffset 0.4s cubic-bezier(0.85, 0, 0.15, 1)';
    rayCore.style.strokeDashoffset = '0';
  }, 200);

  // 2. Hit prism, explode violently, show pure rainbow
  setTimeout(() => {
    // Break the complex gemstone apart in 4 major chunks
    fLT.style.transform = 'translate(-40px, -60px) rotate(-15deg)';
    fRT.style.transform = 'translate(40px, -40px) rotate(20deg)';
    fLB.style.transform = 'translate(-30px, 50px) rotate(-10deg)';
    fRB.style.transform = 'translate(50px, 60px) rotate(25deg)';
    
    // Shoot out 5 tiny extra shards in all directions
    shardsExtra.forEach((shard, index) => {
      shard.style.opacity = '1';
      if(index === 0) shard.style.transform = 'translate(-80px, -100px) rotate(-45deg)';
      if(index === 1) shard.style.transform = 'translate(-100px, 20px) rotate(35deg)';
      if(index === 2) shard.style.transform = 'translate(100px, -50px) rotate(60deg)';
      if(index === 3) shard.style.transform = 'translate(50px, 100px) rotate(45deg)';
      if(index === 4) shard.style.transform = 'translate(-60px, 80px) rotate(-30deg)';
    });
    
    // Punch in the beautiful pure rainbow cone with high transparency
    spectrumCone.style.opacity = '0.25'; // Very transparent, like tinted glass
    spectrumGlass.style.opacity = '1';

  }, 600); // Trigger exactly when ray finishes

  // 3. Fast slide left and fade in site
  setTimeout(() => {
    body.classList.remove('intro-active');
  }, 1100);

  // Scroll Reveal Observer
  const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  
  const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Trigger only once
      }
    });
  }, revealOptions);

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  // 4. Bumpy/Wavy Spectrum Animation (Matches User's Sketch)
  const spectrumGlow = document.getElementById('spectrum-glow');
  const spectrumGlassEdge = document.getElementById('spectrum-glass-edge');
  
  function animateSpectrum(time) {
    let path = 'M 260,200 ';
    
    // Top Edge (opens up quickly, then stabilizes above text)
    for (let x = 260; x <= 2000; x += 20) {
      let progress = (x - 260) / (2000 - 260);
      let baseY = 160 - Math.pow(progress, 0.5) * 320; // Sweeps up to y=-160, starts at 160
      
      // Gentle but distinct bumps
      let bump1 = Math.sin(x * 0.015 - time * 0.001) * 15;
      let bump2 = Math.cos(x * 0.03 + time * 0.0015) * 5;
      
      // Smooth start at the prism
      let damp = Math.min(1, (x - 260) / 100);
      
      let y = baseY + (bump1 + bump2) * damp;
      path += `L ${x},${y} `;
    }
    
    // Right Edge
    path += 'L 2000,1000 ';
    
    // Bottom Edge (opens down quickly, then stabilizes below button)
    for (let x = 2000; x >= 260; x -= 20) {
      let progress = (x - 260) / (2000 - 260);
      let baseY = 240 + Math.pow(progress, 0.5) * 450; // Sweeps down to y=690, starts at 240
      
      let bump1 = Math.sin(x * 0.015 + time * 0.0012) * 15;
      let bump2 = Math.cos(x * 0.03 - time * 0.0017) * 5;
      
      let damp = Math.min(1, (x - 260) / 100);
      
      let y = baseY + (bump1 + bump2) * damp;
      path += `L ${x},${y} `;
    }
    path += 'Z';
    
    if (spectrumGlow) spectrumGlow.setAttribute('d', path);
    if (spectrumGlassEdge) spectrumGlassEdge.setAttribute('d', path);
    
    requestAnimationFrame(animateSpectrum);
  }
  
  // Start the animation loop
  requestAnimationFrame(animateSpectrum);

  // 5. Auth Modal Logic
  const btnCabinet = document.getElementById('btn-cabinet');
  const authModalOverlay = document.getElementById('auth-modal-overlay');
  const modalClose = document.getElementById('modal-close');
  
  const formLogin = document.getElementById('form-login');
  const formRegister = document.getElementById('form-register');
  const switchToRegister = document.getElementById('switch-to-register');
  const switchToLogin = document.getElementById('switch-to-login');

  // 6. Functional Auth & Cabinet Logic
  const cabinetPage = document.getElementById('cabinet-page');
  const cabUsername = document.getElementById('cab-username');
  const cabEmail = document.getElementById('cab-email');
  const btnCabHome = document.getElementById('btn-cab-home');
  const btnLogout = document.getElementById('btn-logout');

  function checkLoginState() {
    const userStr = localStorage.getItem('prismaUser');
    if (userStr && btnCabinet) {
      const user = JSON.parse(userStr);
      btnCabinet.innerText = 'Кабинет (' + user.username + ')';
    } else if (btnCabinet) {
      btnCabinet.innerText = 'Личный кабинет';
    }
  }
  checkLoginState();

  if (btnCabinet && authModalOverlay && modalClose) {
    // Open modal OR Cabinet
    btnCabinet.addEventListener('click', (e) => {
      e.preventDefault();
      const userStr = localStorage.getItem('prismaUser');
      if (userStr) {
        // Logged in -> show cabinet
        const user = JSON.parse(userStr);
        cabUsername.innerText = user.username;
        cabEmail.innerText = user.email;
        
        // Load custom avatar if exists
        const cabAvatar = document.getElementById('cab-avatar');
        if (cabAvatar) {
          cabAvatar.src = user.avatar || 'https://cdn.discordapp.com/embed/avatars/1.png';
        }

        cabinetPage.style.display = 'flex';
        setTimeout(() => cabinetPage.classList.add('active'), 10);
      } else {
        // Not logged in -> show modal
        authModalOverlay.classList.add('active');
      }
    });

    // Close modal on 'X' click
    modalClose.addEventListener('click', () => {
      authModalOverlay.classList.remove('active');
    });

    // Close modal on outside click
    authModalOverlay.addEventListener('click', (e) => {
      if (e.target === authModalOverlay) {
        authModalOverlay.classList.remove('active');
      }
    });
  }

  if (switchToRegister && switchToLogin) {
    // Switch to Register
    switchToRegister.addEventListener('click', () => {
      formLogin.style.display = 'none';
      formRegister.style.display = 'block';
    });

    // Switch to Login
    switchToLogin.addEventListener('click', () => {
      formRegister.style.display = 'none';
      formLogin.style.display = 'block';
    });
  }

  // Custom Toast System
  window.showToast = function(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'glass-toast';
    toast.innerText = message;
    container.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, 3000);
  };

  // Handle Login & Register
  const btnLoginSubmit = document.getElementById('btn-login-submit');
  const btnRegisterSubmit = document.getElementById('btn-register-submit');
  const loginEmail = document.getElementById('login-email');
  const loginPass = document.getElementById('login-pass');
  const regUser = document.getElementById('reg-user');
  const regEmail = document.getElementById('reg-email');
  const regPass = document.getElementById('reg-pass');

  if (btnRegisterSubmit) {
    btnRegisterSubmit.addEventListener('click', () => {
      const username = regUser.value.trim();
      const email = regEmail.value.trim();
      const password = regPass.value.trim();

      if (username && email && password) {
        // Validations
        const userRegex = /^[a-zA-Z0-9]+$/;
        if (!userRegex.test(username)) {
          return showToast('Логин должен состоять только из латиницы и цифр!');
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
          return showToast('Введите корректный формат Email!');
        }

        const passRegex = /^[a-zA-Z0-9!@#\$%\^\&*\)\(+=._-]+$/;
        if (!passRegex.test(password) || password.length < 5) {
          return showToast('Пароль: латиница, цифры, спецсимволы (мин. 5 символов).');
        }

        const newUser = { username, email, password };
        localStorage.setItem('prismaUser', JSON.stringify(newUser));
        
        showToast('Регистрация успешна!');
        authModalOverlay.classList.remove('active');
        checkLoginState();
        btnCabinet.click(); // Open cabinet
      } else {
        showToast('Пожалуйста, заполните все поля!');
      }
    });
  }

  if (btnLoginSubmit) {
    btnLoginSubmit.addEventListener('click', () => {
      const emailVal = loginEmail.value.trim();
      const passVal = loginPass.value.trim();
      if (emailVal && passVal) {
        const userStr = localStorage.getItem('prismaUser');
        if (userStr) {
          const user = JSON.parse(userStr);
          if ((user.email === emailVal || user.username === emailVal) && user.password === passVal) {
            authModalOverlay.classList.remove('active');
            checkLoginState();
            btnCabinet.click();
            return;
          }
        }
        showToast('Неверный логин или пароль!');
      } else {
        showToast('Заполните все поля!');
      }
    });
  }

  if (btnCabHome) {
    btnCabHome.addEventListener('click', () => {
      cabinetPage.classList.remove('active');
      setTimeout(() => cabinetPage.style.display = 'none', 400);
    });
  }

  if (btnLogout) {
    btnLogout.addEventListener('click', () => {
      localStorage.removeItem('prismaUser');
      cabinetPage.classList.remove('active');
      setTimeout(() => cabinetPage.style.display = 'none', 400);
      checkLoginState();
    });
  }
});

  // Cabinet Tabs Logic
  const navLinks = document.querySelectorAll('.cab-nav-link');
  const tabContents = document.querySelectorAll('.cab-tab-content');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      const targetId = link.getAttribute('data-target');
      tabContents.forEach(content => {
        if(content.id === targetId) {
          content.style.display = 'block';
        } else {
          content.style.display = 'none';
        }
      });
    });
  });


  // Avatar Upload UI
  const avatarUpload = document.getElementById('avatar-upload');
  const avatarLabel = document.getElementById('avatar-label');
  if(avatarUpload && avatarLabel) {
    avatarUpload.addEventListener('change', (e) => {
      if(e.target.files.length > 0) {
        avatarLabel.innerText = e.target.files[0].name;
        avatarLabel.style.borderColor = '#00ff00';
        avatarLabel.style.color = '#00ff00';
      } else {
        avatarLabel.innerText = 'Выбрать файл';
        avatarLabel.style.borderColor = '';
        avatarLabel.style.color = '';
      }
    });
  }



  // Save Avatar Logic
  const btnSaveAvatar = document.getElementById('btn-save-avatar');
  if(avatarUpload && btnSaveAvatar) {
    btnSaveAvatar.addEventListener('click', () => {
      if(avatarUpload.files.length > 0) {
        const file = avatarUpload.files[0];
        const reader = new FileReader();
        reader.onload = function(e) {
          const dataUrl = e.target.result;
          
          // Update visual
          const cabAvatar = document.getElementById('cab-avatar');
          if(cabAvatar) cabAvatar.src = dataUrl;
          
          // Save to local storage
          const userStr = localStorage.getItem('prismaUser');
          if(userStr) {
            const user = JSON.parse(userStr);
            user.avatar = dataUrl;
            localStorage.setItem('prismaUser', JSON.stringify(user));
          }
          
          showToast('Аватарка успешно обновлена!');
          avatarUpload.value = '';
          avatarLabel.innerText = 'Выбрать файл';
          avatarLabel.style.borderColor = '';
          avatarLabel.style.color = '';
        };
        reader.readAsDataURL(file);
      } else {
        showToast('Пожалуйста, сначала выберите файл!');
      }
    });
  }

