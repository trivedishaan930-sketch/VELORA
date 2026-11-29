/* VELORA Compass — deterministic personalisation, processed on-device. */
(() => {
  'use strict';
  const STORAGE_KEY = 'velora.compass.blueprint.v1';
  const form = document.getElementById('compassForm');
  const result = document.getElementById('compassResult');
  const validation = document.getElementById('compassValidation');
  const savedPanel = document.getElementById('compassSavedPanel');
  const toast = document.getElementById('compassToast');
  if (!form || !result) return;

  const focusProfiles = {
    connection: {
      title: 'The Connection Keeper',
      summary: 'You are drawn to shared moments where attention matters more than spectacle. A thoughtful conversation, a small ritual or one experience chosen together may be more memorable than a packed schedule.',
      first: 'Choose one shared anchor — a walk, a meal, a workshop or a small celebration. Agree on pace and spending comfort together, then leave room for the moment to unfold.'
    },
    calm: {
      title: 'The Quiet Curator',
      summary: 'Space, unhurried time and a sense of ease appear to be important ingredients for you today. A smaller number of well-chosen details may feel better than trying to fit everything in.',
      first: 'Protect an open stretch of time. Choose one gentle highlight, make the practical journey simple and avoid filling the day from beginning to end.'
    },
    discovery: {
      title: 'The Curious Explorer',
      summary: 'A sense of discovery gives your plans energy. New streets, unfamiliar food, a local maker or a different point of view may be the details that stay with you.',
      first: 'Choose one experience that introduces you to something unfamiliar, then keep the next part of the day flexible so discovery does not become a race.'
    },
    culture: {
      title: 'The Culture Seeker',
      summary: 'Place, stories, craft and local character give an experience its depth. You may enjoy understanding why a place feels the way it does, not simply collecting attractions.',
      first: 'Build around one cultural anchor — a heritage walk, local food experience, craft studio or gallery — and leave time to understand the context respectfully.'
    },
    celebration: {
      title: 'The Occasion Maker',
      summary: 'A meaningful detail or shared ritual can make ordinary time feel distinct. You appear to value an experience that feels considered, personal and worth remembering.',
      first: 'Pick one moment you would like to remember. Let the rest of the plan support it with comfortable timing, a thoughtful detail and a little breathing room.'
    },
    confidence: {
      title: 'The Gentle Starter',
      summary: 'A clear first step and a comfortable pace can make new experiences easier to begin. You do not need a packed plan to make meaningful progress.',
      first: 'Start with one manageable activity and a simple route. Decide what comes next only after you know how the first step feels.'
    }
  };

  const settingLabels = {
    nature: 'Nature & open space',
    city: 'City & architecture',
    coast: 'Water & coastline',
    food: 'Food & local craft',
    creative: 'Creative & design-led',
    outdoors: 'Outdoors & movement'
  };
  const companyLabels = {
    solo: 'Independent time',
    one: 'One-to-one connection',
    small: 'A small circle',
    group: 'A wider group'
  };
  const paceLabels = {
    slow: 'Unhurried',
    balanced: 'A considered balance',
    active: 'Full of movement'
  };
  const planningLabels = {
    open: 'Keep it open',
    light: 'A light framework',
    clear: 'A clear plan'
  };
  const priorityLabels = {
    budget: 'Budget clarity',
    access: 'Ease & accessibility',
    quiet: 'Quiet & personal space',
    local: 'Local character',
    comfort: 'Comfort & quality',
    flexibility: 'Room to change course'
  };

  let currentBlueprint = null;
  let toastTimer = null;

  function announce(message) {
    validation.textContent = '';
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2800);
  }

  function readAnswers() {
    const data = new FormData(form);
    return {
      focus: data.get('focus'),
      settings: data.getAll('settings'),
      company: data.get('company'),
      pace: data.get('pace'),
      planning: data.get('planning'),
      priorities: data.getAll('priorities')
    };
  }

  function validateAnswers(answers) {
    if (!focusProfiles[answers.focus] ||
        !Array.isArray(answers.settings) || answers.settings.length < 1 || answers.settings.length > 2 ||
        answers.settings.some(value => !settingLabels[value]) ||
        !companyLabels[answers.company] || !paceLabels[answers.pace] || !planningLabels[answers.planning] ||
        !Array.isArray(answers.priorities) || answers.priorities.length > 2 ||
        answers.priorities.some(value => !priorityLabels[value])) return false;
    return true;
  }

  function personalisedRhythm(answers) {
    if (answers.planning === 'clear') return 'Essentials first, then freedom';
    if (answers.planning === 'open') return 'Flexible and spontaneous';
    return answers.pace === 'slow' ? 'A light plan with breathing room' : 'A few anchors, with room to adapt';
  }

  function companyDescription(value) {
    const descriptions = {
      solo: 'Keep the experience independent and let social interaction remain optional.',
      one: 'Make space for both people to shape the experience and agree on the practical details.',
      small: 'Choose settings that make conversation and shared decisions easy.',
      group: 'Make the plan inclusive: agree on timing, comfort, cost and different energy levels.'
    };
    return descriptions[value];
  }

  function paceDescription(value) {
    const descriptions = {
      slow: 'Protect open time and avoid stacking too many transitions or activities.',
      balanced: 'Choose one or two highlights and leave a comfortable gap between them.',
      active: 'Group nearby activities sensibly and plan breaks so the day remains enjoyable.'
    };
    return descriptions[value];
  }

  function priorityDescription(value) {
    const descriptions = {
      budget: 'Separate fixed costs, estimates and optional extras before committing.',
      access: 'Check actual access, transfers, surfaces, facilities and provider details before booking.',
      quiet: 'Look for reliable evidence about noise, crowd patterns and the timing of visits.',
      local: 'Prioritise respectful local context and providers with clear, traceable information.',
      comfort: 'Check the essentials — location, cancellation terms, facilities and journey effort.',
      flexibility: 'Keep refundable or changeable choices in mind and leave an alternative.'
    };
    return descriptions[value];
  }

  function makeBlueprint(answers) {
    const focus = focusProfiles[answers.focus];
    const settings = answers.settings.map(value => settingLabels[value]);
    const priorities = answers.priorities.map(value => priorityLabels[value]);
    const environment = settings.join(' + ');
    const keyPriority = answers.priorities[0] ? priorityDescription(answers.priorities[0]) : 'Keep the practical basics clear, then leave room for a little spontaneity.';
    const settingAdvice = {
      nature: 'For nature-led time, check actual access, weather and route effort before choosing a walk or outdoor stay.',
      city: 'For a city experience, build around one walkable neighbourhood or cultural anchor rather than crossing the city repeatedly.',
      coast: 'For a coast or water setting, check local conditions and access, then protect an unhurried stretch near the water.',
      food: 'For food and craft, look for a clearly described local experience and support makers or providers with transparent details.',
      creative: 'For design-led time, choose one gallery, studio, store or considered space and allow time to notice the details.',
      outdoors: 'For active time, match the route to your ability and check conditions, equipment and the provider before setting out.'
    };
    const socialAdvice = companyDescription(answers.company);
    const paceAdvice = paceDescription(answers.pace);
    const firstMove = focus.first + ' ' + settingAdvice[answers.settings[0]] + ' ' + socialAdvice + ' ' + paceAdvice;
    const summary = focus.summary + ' Your preferred setting is ' + environment.toLowerCase() +
      ', with ' + paceLabels[answers.pace].toLowerCase() + ' time and ' +
      companyLabels[answers.company].toLowerCase() + '.';
    return {
      version: 1,
      createdAt: new Date().toISOString(),
      answers: {
        focus: answers.focus,
        settings: answers.settings.slice(),
        company: answers.company,
        pace: answers.pace,
        planning: answers.planning,
        priorities: answers.priorities.slice()
      },
      profile: {
        title: focus.title,
        summary,
        firstMove,
        environment,
        company: companyLabels[answers.company],
        companyNote: companyDescription(answers.company),
        pace: paceLabels[answers.pace],
        paceNote: paceDescription(answers.pace),
        planning: personalisedRhythm(answers),
        priorities,
        priorityNote: keyPriority
      }
    };
  }

  function createCard(label, value, detail) {
    const card = document.createElement('article');
    card.className = 'compass-blueprint-card';
    const eyebrow = document.createElement('span');
    eyebrow.textContent = label;
    const title = document.createElement('b');
    title.textContent = value;
    const note = document.createElement('p');
    note.textContent = detail;
    card.append(eyebrow, title, note);
    return card;
  }

  function renderBlueprint(blueprint) {
    const profile = blueprint.profile;
    document.getElementById('compassResultTitle').textContent = profile.title;
    document.getElementById('compassResultSummary').textContent = profile.summary;
    document.getElementById('compassFirstMove').textContent = profile.firstMove;
    const grid = document.getElementById('compassBlueprintGrid');
    grid.replaceChildren(
      createCard('YOUR SETTING', profile.environment, 'The places and surroundings you selected.'),
      createCard('YOUR COMPANY', profile.company, profile.companyNote),
      createCard('YOUR PACE', profile.pace, profile.paceNote),
      createCard('YOUR PLANNING RHYTHM', profile.planning, profile.priorityNote)
    );
    result.hidden = false;
    result.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    document.getElementById('saveBlueprint').textContent = isSaved(blueprint) ? 'Blueprint saved on this device' : 'Save my blueprint on this device';
    document.getElementById('saveBlueprint').disabled = isSaved(blueprint);
  }

  function isSaved(blueprint) {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      return Boolean(stored && blueprint && stored.createdAt === blueprint.createdAt);
    } catch { return false; }
  }

  function validateBlueprint(value) {
    return Boolean(value && value.version === 1 && typeof value.createdAt === 'string' &&
      validateAnswers(value.answers) && value.profile &&
      typeof value.profile.title === 'string' && typeof value.profile.summary === 'string' &&
      typeof value.profile.firstMove === 'string' && Array.isArray(value.profile.priorities));
  }

  function updateSavedPanel() {
    let stored = null;
    try { stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null'); } catch {}
    savedPanel.hidden = !validateBlueprint(stored);
  }

  form.addEventListener('change', event => {
    const fieldset = event.target.closest('fieldset[data-max-select]');
    if (fieldset && event.target.checked) {
      const maximum = Number(fieldset.dataset.maxSelect) || 2;
      const checked = [...fieldset.querySelectorAll('input[type="checkbox"]:checked')];
      if (checked.length > maximum) {
        event.target.checked = false;
        announce('Choose up to ' + maximum + ' options in this section.');
        return;
      }
    }
    if (currentBlueprint) {
      currentBlueprint = null;
      result.hidden = true;
      validation.textContent = 'Your choices changed. Reveal a fresh blueprint to update your result.';
    }
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    const answers = readAnswers();
    if (!form.reportValidity() || !validateAnswers(answers)) {
      validation.textContent = 'Please choose an answer for questions 01–05 and at least one setting in question 02.';
      return;
    }
    currentBlueprint = makeBlueprint(answers);
    validation.textContent = '';
    renderBlueprint(currentBlueprint);
  });

  document.getElementById('saveBlueprint').addEventListener('click', () => {
    if (!currentBlueprint || !validateAnswers(currentBlueprint.answers)) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(currentBlueprint));
      updateSavedPanel();
      document.getElementById('saveBlueprint').textContent = 'Blueprint saved on this device';
      document.getElementById('saveBlueprint').disabled = true;
      announce('Your blueprint has been saved on this device.');
    } catch {
      announce('Browser storage is unavailable. Export a copy instead.');
    }
  });

  document.getElementById('exportBlueprint').addEventListener('click', () => {
    if (!currentBlueprint) return;
    const p = currentBlueprint.profile;
    const lines = [
      'VELORA — MY EXPERIENCE BLUEPRINT',
      'Created: ' + currentBlueprint.createdAt,
      '',
      p.title,
      p.summary,
      '',
      'SETTING: ' + p.environment,
      'COMPANY: ' + p.company,
      'PACE: ' + p.pace,
      'PLANNING RHYTHM: ' + p.planning,
      'PRIORITIES: ' + (p.priorities.length ? p.priorities.join(', ') : 'Not specified'),
      '',
      'YOUR BEST FIRST MOVE',
      p.firstMove,
      '',
      'This reflects choices made today. It is not a psychological assessment or a live external AI recommendation.',
      'Your blueprint was generated in the browser and was not sent to a VELORA server.'
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'velora-experience-blueprint.txt';
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    announce('A text copy of your blueprint is ready.');
  });

  document.getElementById('retakeCompass').addEventListener('click', () => {
    result.hidden = true;
    currentBlueprint = null;
    validation.textContent = '';
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  document.getElementById('loadSavedBlueprint').addEventListener('click', () => {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (!validateBlueprint(stored)) {
        updateSavedPanel();
        announce('No valid saved blueprint was found on this device.');
        return;
      }
      form.reset();
      for (const type of ['radio', 'checkbox']) {
        for (const input of form.querySelectorAll('input[type="' + type + '"]')) {
          const values = type === 'checkbox' ? stored.answers[input.name] : [stored.answers[input.name]];
          input.checked = Array.isArray(values) && values.includes(input.value);
        }
      }
      currentBlueprint = stored;
      renderBlueprint(stored);
      announce('Your saved blueprint is ready.');
    } catch {
      announce('The saved blueprint could not be opened.');
    }
  });

  document.getElementById('clearSavedBlueprint').addEventListener('click', () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      updateSavedPanel();
      if (currentBlueprint) {
        document.getElementById('saveBlueprint').disabled = false;
        document.getElementById('saveBlueprint').textContent = 'Save my blueprint on this device';
      }
      announce('Your saved blueprint was removed from this device.');
    } catch {
      announce('Browser storage is unavailable. Clear this site data in your browser settings instead.');
    }
  });

  updateSavedPanel();
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();