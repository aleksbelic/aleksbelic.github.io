// ready
document.addEventListener('DOMContentLoaded', () => {
  // tooltips init
  const tooltipTriggerList = document.querySelectorAll(
    '[data-bs-toggle="tooltip"]'
  );
  [...tooltipTriggerList].map(
    (tooltipTriggerEl) => new bootstrap.Tooltip(tooltipTriggerEl)
  );

  // highlight observer
  const highlightObserver = new IntersectionObserver(highlightObserverCallback);
  const highlightedElemements = document.querySelectorAll(
    '.highlight-green, .highlight-blue'
  );
  highlightedElemements.forEach((element) => {
    highlightObserver.observe(element);
  });
  function highlightObserverCallback(elements, observer) {
    elements.forEach((element) => {
      if (element.isIntersecting) {
        element.target.classList.add('visible');
        observer.unobserve(element.target);
      }
    });
  }

  // reveal on scroll observer
  const revealObserver = new IntersectionObserver(
    (elements) => {
      elements.forEach((element) => {
        if (element.isIntersecting) {
          element.target.classList.add('visible');
          revealObserver.unobserve(element.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );
  document.querySelectorAll('.reveal').forEach((el) => {
    revealObserver.observe(el);
  });

  // contact section (not present on every page, e.g. 404)
  const emailElem = document.getElementById('email');
  if (emailElem) {
    emailElem.textContent = uncryptMailto('dohnv1eholfCjpdlo1frp');

    // terminal-style status line under the buttons
    const statusElem = document.getElementById('contact-status');
    let statusTimer = null;
    const showStatus = (text, ok) => {
      statusElem.textContent = '> ' + text;
      statusElem.classList.toggle('ok', ok);
      statusElem.classList.toggle('err', !ok);
      clearTimeout(statusTimer);
      statusTimer = setTimeout(() => {
        statusElem.textContent = '';
      }, 3000);
    };
    const copyOnClick = (buttonId, getText, okMsg, errMsg) => {
      document.getElementById(buttonId).addEventListener('click', () => {
        navigator.clipboard.writeText(getText()).then(
          () => showStatus(okMsg, true),
          () => showStatus(errMsg, false)
        );
      });
    };

    // copy email to clipboard
    copyOnClick(
      'copy-email-to-clipboard',
      () => uncryptMailto('dohnv1eholfCjpdlo1frp'),
      'email copied to clipboard \u2713',
      'email could not be copied :('
    );

    // copy PGP key to clipboard
    const pgpKeyElem = document.getElementById('pgp-key');
    copyOnClick(
      'copy-pgp-key-to-clipboard',
      () => pgpKeyElem.textContent.trim() + '\n',
      'pgp key copied to clipboard \u2713',
      'pgp key could not be copied :('
    );
  }

  // footer year
  const currentYearElem = document.getElementById('current-year');
  if (currentYearElem) {
    currentYearElem.textContent = new Date().getFullYear();
  }

  // auto-close menu on select
  document.querySelectorAll('nav a.nav-link').forEach((navLink) => {
    navLink.addEventListener('click', () => {
      let hamburgerMenuBtn = document.querySelector(
        'button.navbar-toggler[aria-expanded="true"]'
      );
      if (hamburgerMenuBtn !== null) {
        hamburgerMenuBtn.click();
      }
    });
  });

  // lil fucker
  let consoleNoseyLilFuckerStyle1 =
    'background-color: black; color: white; font-weight: bold; padding: 5px; border-radius: 5px;';
  let consoleNoseyLilFuckerStyle2 =
    'color: crimson; font-size: 22px; font-weight: bold;';
  console.log(
    "%c...nosey little fucker, aren't you?",
    consoleNoseyLilFuckerStyle1
  );
  console.log('%c( ಠ.ಠ)', consoleNoseyLilFuckerStyle2);
});
