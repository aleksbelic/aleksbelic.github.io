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
  if (document.getElementById('email')) {
    // copy email to clipboard
    document.getElementById('email').value = uncryptMailto(
      'dohnv1eholfCjpdlo1frp'
    );
    const copyEmailToClipboardElem = document.querySelector(
      '#copy-email-to-clipboard'
    );
    const copyEmailToClipboardTooltipObj = bootstrap.Tooltip.getOrCreateInstance(
      copyEmailToClipboardElem
    );
    copyEmailToClipboardElem.addEventListener('hidden.bs.tooltip', () => {
      copyEmailToClipboardTooltipObj.setContent({
        '.tooltip-inner': 'Copy email to clipboard',
      });
    });
    copyEmailToClipboardElem.addEventListener('click', () => {
      navigator.clipboard.writeText(uncryptMailto('dohnv1eholfCjpdlo1frp')).then(
        () => {
          copyEmailToClipboardTooltipObj.setContent({
            '.tooltip-inner': 'Copied!',
          });
        },
        () => {
          copyEmailToClipboardTooltipObj.setContent({
            '.tooltip-inner': 'Email could not be copied! :(',
          });
        }
      );
    });
    copyEmailToClipboardElem.addEventListener('mouseleave', () => {
      copyEmailToClipboardElem.blur();
    });

    // copy PGP key to clipboard
    const copyPgpKeyToClipboardElem = document.querySelector(
      '#copy-pgp-key-to-clipboard'
    );
    const copyPgpKeyToClipboardTooltipObj = bootstrap.Tooltip.getOrCreateInstance(
      copyPgpKeyToClipboardElem
    );
    copyPgpKeyToClipboardElem.addEventListener('hidden.bs.tooltip', () => {
      copyPgpKeyToClipboardTooltipObj.setContent({
        '.tooltip-inner': 'Copy PGP key to clipboard',
      });
    });
    const pgpKeyElem = document.querySelector('#pgp-key');
    copyPgpKeyToClipboardElem.addEventListener('click', () => {
      navigator.clipboard.writeText(pgpKeyElem.textContent.trim() + '\n').then(
        () => {
          copyPgpKeyToClipboardTooltipObj.setContent({
            '.tooltip-inner': 'Copied!',
          });
        },
        () => {
          copyPgpKeyToClipboardTooltipObj.setContent({
            '.tooltip-inner': 'PGP key could not be copied! :(',
          });
        }
      );
    });
    copyPgpKeyToClipboardElem.addEventListener('mouseleave', () => {
      copyPgpKeyToClipboardElem.blur();
    });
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
