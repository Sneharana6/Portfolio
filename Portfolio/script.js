
    // Simple reveal on scroll
    const revealEls = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if(e.isIntersecting) e.target.classList.add('visible');
      });
    }, {threshold:0.12});
    revealEls.forEach(el => io.observe(el));

    // Smooth nav (already via CSS scroll-behavior but ensure mobile offset)
    document.querySelectorAll('a[href^="#"]').forEach(a=>{
      a.addEventListener('click', (e)=>{
        const href = a.getAttribute('href');
        if(href.startsWith('#')){
          e.preventDefault();
          const el = document.querySelector(href);
          if(!el) return;
          const top = el.getBoundingClientRect().top + window.scrollY - 64; // offset for header
          window.scrollTo({top,behavior:'smooth'});
        }
      });
    });

    // Fake resume download handler (replace with actual resume file URL)
    function downloadResume(){
      // Replace with your resume path if uploaded, e.g. '/assets/sneha_resume.pdf'
      const url = '#';
      if(url === '#'){
        alert('Downloaded');
        return;
      }
      window.open(url,'_blank');
    }

    // Simple contact form handler (placeholder)
    function handleContact(e){
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const msg = document.getElementById('message').value.trim();
      // In production, send to server / email API. For demo, show message.
      const fm = document.getElementById('form-msg');
      fm.textContent = 'Thanks, ' + (name || 'there') + '! Your message has been recorded (demo).';
      setTimeout(()=>{fm.textContent='';}, 5000);
      e.target.reset();
    }
