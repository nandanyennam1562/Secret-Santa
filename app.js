const SUPABASE_URL = 'https://kmzyzisswqjzypsxwycf.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_DO2ZniHdXs5udXuin_Y3PA_VHDzUufU';
const db = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const EMAIL_REGEX = /^se26(mcys|maid)\d{3}@mahindrauniversity\.edu\.in$/i;

const ABOUT_ME_QUESTIONS = [
  {
    id: 'q1',
    number: 1,
    prompt: 'What do you enjoy doing in your free time?',
    max: 4,
    options: [
      'Reading', 'Gaming', 'Travelling', 'Cooking', 'Fitness',
      'Listening to music', 'Watching movies/TV shows', 'Art & Crafts',
      'Shopping', 'Sports', 'Photography', 'Exploring new places',
      'Spending time with friends', 'Other'
    ]
  },
  {
    id: 'q2',
    number: 2,
    prompt: 'What kind of gifts would you enjoy?',
    max: 3,
    options: [
      'Practical', 'Personalised', 'Funny', 'Aesthetic', 'Luxury',
      'Handmade', 'Tech-related', 'Experience-based', 'Sentimental', 'Surprise gifts'
    ]
  },
  {
    id: 'q3',
    number: 3,
    prompt: 'Which category of gifts excites you the most?',
    max: 3,
    options: [
      'Gadgets & Electronics', 'Clothing', 'Accessories', 'Stationery',
      'Home Decor', 'Skincare', 'Books', 'Food & Beverages', 'Games & Toys',
      'Fitness & Sports', 'Fragrances', 'Travel accessories', 'Lifestyle products'
    ]
  },
  {
    id: 'q4',
    number: 4,
    prompt: 'What kind of gifts do you prefer?',
    max: 3,
    options: [
      'Something I can use daily', 'Something decorative',
      "Something I wouldn't buy myself", 'Something sentimental',
      'Something surprising', 'Something related to my hobbies',
      'Something unique or unusual'
    ]
  },
  {
    id: 'q5',
    number: 5,
    prompt: "What's your preferred gift aesthetic?",
    max: 2,
    options: [
      'Minimalist', 'Vintage', 'Cute', 'Elegant', 'Quirky', 'Colourful',
      'Dark Academia', 'Luxury', 'Retro', 'Pastel', 'Rustic', 'Modern'
    ]
  },
  {
    id: 'q6',
    number: 6,
    prompt: "What's your favourite snack?",
    max: 3,
    options: [
      'Chocolates', 'Chips', 'Cookies', 'Popcorn', 'Nuts',
      'Candies', 'Indian snacks', 'Biscuits', 'Dry fruits', 'Cakes & Pastries'
    ]
  },
  {
    id: 'q7',
    number: 7,
    prompt: "What's your favourite chocolate?",
    max: 2,
    options: [
      'Dark Chocolate', 'Milk Chocolate', 'White Chocolate', 'Hazelnut',
      'Caramel', 'Fruit & Nut', 'Wafer Chocolate', 'Truffles', 'No preference'
    ]
  },
  {
    id: 'q8',
    number: 8,
    prompt: "What's your favourite colour?",
    max: 4,
    options: [
      'Black', 'White', 'Grey', 'Red', 'Pink', 'Baby Pink', 'Purple',
      'Lavender', 'Blue', 'Baby Blue', 'Navy Blue', 'Sky Blue', 'Green',
      'Sage Green', 'Olive Green', 'Yellow', 'Orange', 'Brown', 'Beige',
      'Cream', 'Maroon', 'Burgundy', 'Teal', 'Turquoise', 'Peach',
      'Coral', 'Pastel Shades', 'Earthy Tones', 'No Preference'
    ]
  },
  {
    id: 'q9',
    number: 9,
    prompt: "What's your favourite season?",
    max: 1,
    options: ['Summer', 'Winter', 'Monsoon', 'Spring', 'Autumn']
  },
  {
    id: 'q10',
    number: 10,
    prompt: 'What accessories do you usually wear?',
    max: 4,
    options: [
      'Watches', 'Bracelets', 'Rings', 'Necklaces', 'Earrings',
      'Caps', 'Sunglasses', 'Belts', 'Bags', 'None'
    ]
  },
  {
    id: 'q11',
    number: 11,
    prompt: 'What scents do you prefer?',
    max: 3,
    options: [
      'Floral', 'Woody', 'Citrus', 'Fresh', 'Vanilla',
      'Musk', 'Fruity', 'Aquatic', 'Spicy', 'Sweet'
    ]
  },
  {
    id: 'q12',
    number: 12,
    prompt: 'What stationery do you love?',
    max: 3,
    options: [
      'Notebooks', 'Pens', 'Sticky Notes', 'Planners', 'Desk Accessories',
      'Art Supplies', 'Journals', 'Highlighters', 'Bookmarks', 'Organisers'
    ]
  },
  {
    id: 'q13',
    number: 13,
    prompt: 'What do you collect?',
    max: 2,
    options: [
      'Books', 'Sneakers', 'Fragrances', 'Figurines', 'Mugs',
      'Watches', 'Coins', 'Keychains', 'Cards', 'Nothing in particular'
    ]
  },
  {
    id: 'q14',
    number: 14,
    prompt: "What's your favourite clothing style?",
    max: 3,
    options: [
      'Casual', 'Formal', 'Streetwear', 'Ethnic', 'Sporty',
      'Minimalist', 'Oversized', 'Smart Casual', 'Vintage', 'Athleisure'
    ]
  },
  {
    id: 'q15',
    number: 15,
    prompt: 'What gifts would you NOT like?',
    max: 4,
    options: [
      'Soft Toys', 'Mugs', 'Perfumes', 'Chocolates', 'Clothing',
      'Skincare', 'Stationery', 'Decorative Items', 'Books',
      'Accessories', 'Food Items'
    ]
  },
  {
    id: 'q16',
    number: 16,
    prompt: 'What should your Secret Santa avoid?',
    max: 4,
    options: [
      'Strong fragrances', 'Bright colours', 'Generic gifts', 'Edible gifts',
      'Personal care products', 'Clothing', 'Allergens',
      'Religious or symbolic items', 'No particular restrictions'
    ]
  }
];

let pendingEmail = null;
let currentUserEmail = null;
let currentUserIsAdmin = false;
let aboutMeAnswers = {};
let currentQuestionIndex = 0;

function showMsg(id, text, type) {
  const el = document.getElementById(id);
  el.textContent = text;
  el.className = 'msg' + (id === 'homeMsg' ? ' msg-spaced' : '') + (type ? ` ${type}` : '');
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function hideAllViews() {
  document.getElementById('authView').classList.add('hidden');
  document.getElementById('homeView').classList.add('hidden');
  document.getElementById('aboutMeView').classList.add('hidden');
  document.getElementById('adminView').classList.add('hidden');
  document.getElementById('appShell').classList.remove('has-admin');
}

function resetToEmail() {
  pendingEmail = null;
  document.getElementById('otpForm').classList.add('hidden');
  document.getElementById('emailForm').classList.remove('hidden');
  document.getElementById('otp').value = '';
  showMsg('authMsg', '', '');
}

function openHomeView() {
  hideAllViews();
  document.getElementById('homeView').classList.remove('hidden');
  document.getElementById('adminBtn').classList.toggle('hidden', !currentUserIsAdmin);
  loadRegisteredTicker();
}

function openAdminView() {
  if (!currentUserIsAdmin) return;
  hideAllViews();
  document.getElementById('adminView').classList.remove('hidden');
  showMsg('adminMsg', '', '');
  loadRoster();
}

async function openAboutMeView() {
  if (!currentUserEmail) return;
  hideAllViews();
  document.getElementById('aboutMeView').classList.remove('hidden');
  showMsg('aboutMsg', '', '');
  setSaveStatus('Loading...', '');

  const { data, error } = await db
    .from('allowed_users')
    .select('about_me')
    .ilike('email', currentUserEmail)
    .maybeSingle();

  if (error) {
    setSaveStatus('Offline draft', 'error');
    showMsg('aboutMsg', 'Could not load saved answers from server.', 'error');
  } else {
    aboutMeAnswers = (data?.about_me && typeof data.about_me === 'object') ? { ...data.about_me } : {};
    setSaveStatus('Auto-save on', 'saved');
  }

  renderQuestion();
}

function setSaveStatus(text, state) {
  const el = document.getElementById('aboutSaveStatus');
  el.textContent = text;
  el.className = 'save-status' + (state ? ` ${state}` : '');
}

function renderQuestion() {
  const q = ABOUT_ME_QUESTIONS[currentQuestionIndex];
  const selected = Array.isArray(aboutMeAnswers[q.id]) ? aboutMeAnswers[q.id] : [];
  const total = ABOUT_ME_QUESTIONS.length;

  document.getElementById('aboutProgressText').textContent = `Question ${q.number} of ${total}`;
  document.getElementById('aboutProgressFill').style.width = `${(q.number / total) * 100}%`;
  document.getElementById('aboutQuestionPrompt').textContent = `${q.number}. ${q.prompt}`;
  document.getElementById('aboutQuestionLimit').textContent =
    q.max === 1
      ? `Select 1 option (${selected.length}/1 selected)`
      : `Select up to ${q.max} options (${selected.length}/${q.max} selected)`;

  const grid = document.getElementById('aboutOptionsGrid');
  grid.innerHTML = q.options
    .map((option) => {
      const isSelected = selected.includes(option);
      const isCapped = !isSelected && selected.length >= q.max && q.max > 1;
      return `
        <button
          type="button"
          class="option-chip${isSelected ? ' selected' : ''}${isCapped ? ' capped' : ''}"
          aria-pressed="${isSelected}"
          onclick="toggleOption('${q.id}', '${option.replace(/'/g, "\\'")}')"
        >
          ${escapeHtml(option)}
        </button>
      `;
    })
    .join('');

  document.getElementById('prevQuestionBtn').disabled = currentQuestionIndex === 0;
  const nextBtn = document.getElementById('nextQuestionBtn');
  nextBtn.textContent = currentQuestionIndex === total - 1 ? 'Done' : 'Next';
}

async function toggleOption(questionId, option) {
  const q = ABOUT_ME_QUESTIONS.find((item) => item.id === questionId);
  if (!q) return;

  const current = Array.isArray(aboutMeAnswers[questionId]) ? [...aboutMeAnswers[questionId]] : [];
  const existingIdx = current.indexOf(option);

  if (existingIdx !== -1) {
    current.splice(existingIdx, 1);
    showMsg('aboutMsg', '', '');
  } else if (q.max === 1) {
    current.splice(0, current.length, option);
    showMsg('aboutMsg', '', '');
  } else if (current.length < q.max) {
    current.push(option);
    showMsg('aboutMsg', '', '');
  } else {
    showMsg('aboutMsg', `You can select up to ${q.max} options for this question.`, 'error');
    return;
  }

  aboutMeAnswers[questionId] = current;
  renderQuestion();
  await saveAboutMeAnswers();
}

async function saveAboutMeAnswers() {
  if (!currentUserEmail) return;
  setSaveStatus('Saving...', 'saving');

  const { error } = await db
    .from('allowed_users')
    .update({ about_me: aboutMeAnswers })
    .ilike('email', currentUserEmail);

  if (error) {
    setSaveStatus('Save failed', 'error');
    showMsg('aboutMsg', `Auto-save error: ${error.message}`, 'error');
  } else {
    setSaveStatus('Saved ✓', 'saved');
  }
}

function prevQuestion() {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex -= 1;
    showMsg('aboutMsg', '', '');
    renderQuestion();
  }
}

function nextQuestion() {
  if (currentQuestionIndex < ABOUT_ME_QUESTIONS.length - 1) {
    currentQuestionIndex += 1;
    showMsg('aboutMsg', '', '');
    renderQuestion();
  } else {
    openHomeView();
  }
}

function renderMatchCheatSheet(aboutMe) {
  const box = document.getElementById('matchCheatSheet');
  if (!aboutMe || typeof aboutMe !== 'object') {
    box.classList.add('hidden');
    box.innerHTML = '';
    return;
  }

  const rows = ABOUT_ME_QUESTIONS
    .map((q) => {
      const picks = Array.isArray(aboutMe[q.id]) ? aboutMe[q.id] : [];
      if (!picks.length) return null;
      return `
        <div class="cheat-row">
          <div class="cheat-q">${q.number}. ${escapeHtml(q.prompt)}</div>
          <div class="cheat-a">${picks.map((p) => `<span class="cheat-tag">${escapeHtml(p)}</span>`).join('')}</div>
        </div>
      `;
    })
    .filter(Boolean);

  if (!rows.length) {
    box.classList.add('hidden');
    box.innerHTML = '';
    return;
  }

  box.innerHTML = `<div class="cheat-title">Santa's Cheat Sheet</div>${rows.join('')}`;
  box.classList.remove('hidden');
}

async function sendOtp(e) {
  e.preventDefault();
  const email = document.getElementById('email').value.trim().toLowerCase();

  if (!EMAIL_REGEX.test(email)) {
    showMsg('authMsg', 'Please use your valid @mahindrauniversity.edu.in batch email address.', 'error');
    return;
  }

  const { data: allowed, error: allowErr } = await db
    .from('allowed_users')
    .select('email, name')
    .ilike('email', email)
    .maybeSingle();

  if (allowErr) {
    showMsg('authMsg', 'Something went wrong checking the invite list.', 'error');
    return;
  }

  if (!allowed) {
    showMsg('authMsg', "Sorry, you're not invited.", 'error');
    return;
  }

  const { error } = await db.auth.signInWithOtp({ email });
  if (error) {
    showMsg('authMsg', error.message, 'error');
    return;
  }

  pendingEmail = email;
  document.getElementById('emailForm').classList.add('hidden');
  document.getElementById('otpForm').classList.remove('hidden');
  showMsg('authMsg', `8-digit code sent to ${email}! Check your inbox.`, 'success');
}

async function verifyOtp(e) {
  e.preventDefault();
  const token = document.getElementById('otp').value.trim();

  const { error } = await db.auth.verifyOtp({
    email: pendingEmail,
    token,
    type: 'email'
  });

  if (error) {
    showMsg('authMsg', 'Invalid or expired code. Please try again.', 'error');
    return;
  }

  await db.from('allowed_users').update({ is_registered: true }).ilike('email', pendingEmail);
  loadHome(pendingEmail);
}

function updateStepper(status) {
  const map = {
    gathering: 'stageGathering',
    gifting: 'stageGifting'
  };
  const activeId = map[status] || 'stageGathering';
  for (const id of Object.values(map)) {
    const el = document.getElementById(id);
    el.className = 'step-pill' + (id === activeId ? ` active ${status || 'gathering'}` : '');
  }
}

async function loadRegisteredTicker() {
  const bar = document.getElementById('registeredTicker');
  const track = document.getElementById('tickerTrack');
  if (!bar || !track) return;

  const { data, error } = await db.rpc('get_registered_names');
  if (error || !Array.isArray(data) || data.length === 0) {
    bar.classList.add('hidden');
    track.innerHTML = '';
    return;
  }

  track.innerHTML = data
    .map(
      (u) => `<span class="ticker-item"><span class="ticker-check">✓</span> ${escapeHtml(u.name)}</span>`
    )
    .join('');

  const duration = Math.max(14, data.length * 2.5);
  track.style.animationDuration = `${duration}s`;
  bar.classList.remove('hidden');
}

async function loadHome(email) {
  currentUserEmail = email.trim().toLowerCase();
  hideAllViews();
  document.getElementById('homeView').classList.remove('hidden');
  document.getElementById('matchBox').classList.add('hidden');
  document.getElementById('matchCheatSheet').classList.add('hidden');
  showMsg('homeMsg', '', '');

  const { data: userRow, error: userErr } = await db
    .from('allowed_users')
    .select('name, is_admin, about_me')
    .ilike('email', currentUserEmail)
    .maybeSingle();

  if (userErr) console.error('Profile fetch error:', userErr);

  aboutMeAnswers = (userRow?.about_me && typeof userRow.about_me === 'object') ? { ...userRow.about_me } : {};

  if (userRow?.name) {
    document.getElementById('welcomeHeading').textContent = `Heyy ${userRow.name}!`;
  }

  const { data: settings } = await db
    .from('game_settings')
    .select('status')
    .eq('id', 1)
    .single();

  const status = settings?.status || 'gathering';
  updateStepper(status);
  await loadRegisteredTicker();

  if (status === 'gifting') {
    const { data: matches, error: matchErr } = await db.rpc('get_my_match');
    const giftee = !matchErr ? matches?.[0] : null;

    if (matchErr) {
      showMsg('homeMsg', `Could not load your match: ${matchErr.message}`, 'error');
    } else if (!giftee) {
      showMsg('homeMsg', 'Gifting Time is active, but no match was returned for your account.', 'error');
    } else {
      document.getElementById('matchName').textContent = giftee.name || giftee.email || 'Match assigned';
      document.getElementById('matchBox').classList.remove('hidden');
      renderMatchCheatSheet(giftee.about_me);
    }
  }

  currentUserIsAdmin = Boolean(userRow?.is_admin);
  document.getElementById('adminBtn').classList.toggle('hidden', !currentUserIsAdmin);
}

async function addAllowedUser() {
  const email = document.getElementById('inviteEmail').value.trim().toLowerCase();
  const name = document.getElementById('inviteName').value.trim();
  if (!EMAIL_REGEX.test(email) || !name) {
    showMsg('adminMsg', 'Enter a valid @mahindrauniversity.edu.in email and name.', 'error');
    return;
  }
  const { error } = await db.from('allowed_users').insert({ email, name });
  if (error) {
    showMsg('adminMsg', error.message, 'error');
  } else {
    showMsg('adminMsg', `Added ${name}.`, 'success');
    document.getElementById('inviteEmail').value = '';
    document.getElementById('inviteName').value = '';
    loadRoster();
  }
}

async function setGameStatus(status) {
  const { error } = await db.rpc('set_game_status', { new_status: status });
  if (error) {
    showMsg('adminMsg', error.message, 'error');
  } else {
    showMsg('adminMsg', `Stage updated to ${status}.`, 'success');
    loadRoster();
  }
}

async function runShuffle() {
  if (!confirm('Shuffle matches for all registered users and start Gifting Time?')) return;
  const { data, error } = await db.rpc('shuffle_secret_santa');
  if (error) {
    showMsg('adminMsg', error.message, 'error');
  } else {
    showMsg('adminMsg', `Shuffled ${data} participants and started Gifting Time!`, 'success');
    loadRoster();
  }
}

async function loadRoster() {
  const { data, error } = await db
    .from('allowed_users')
    .select('name, email, is_registered, assigned_to_email')
    .order('email');

  const box = document.getElementById('rosterBox');
  if (error) {
    box.innerHTML = `<div class="roster-meta">Could not load roster: ${escapeHtml(error.message)}</div>`;
    return;
  }

  const rows = data || [];
  const nameByEmail = new Map(
    rows.map((u) => [String(u.email || '').trim().toLowerCase(), u.name || ''])
  );

  box.innerHTML = rows
    .map((u) => {
      const targetEmail = String(u.assigned_to_email || '').trim().toLowerCase();
      const targetName = targetEmail ? nameByEmail.get(targetEmail) : '';
      const assignedLabel = targetEmail
        ? `→ ${escapeHtml(targetName || 'Unknown')} (${escapeHtml(targetEmail)})`
        : '→ unassigned';

      return `
        <div class="roster-row">
          <div>
            <div><strong>${escapeHtml(u.name)}</strong> ${u.is_registered ? '✅' : '⏳'}</div>
            <div class="roster-meta">${escapeHtml(u.email)}</div>
          </div>
          <div class="roster-meta roster-assigned">${assignedLabel}</div>
        </div>
      `;
    })
    .join('');
}

async function logout() {
  currentUserEmail = null;
  currentUserIsAdmin = false;
  aboutMeAnswers = {};
  currentQuestionIndex = 0;
  await db.auth.signOut();
  hideAllViews();
  document.getElementById('adminBtn').classList.add('hidden');
  document.getElementById('authView').classList.remove('hidden');
  document.getElementById('matchBox').classList.add('hidden');
  document.getElementById('matchCheatSheet').classList.add('hidden');
  document.getElementById('registeredTicker').classList.add('hidden');
  document.getElementById('tickerTrack').innerHTML = '';
  showMsg('homeMsg', '', '');
  resetToEmail();
}

db.auth.getSession().then(({ data: { session } }) => {
  if (session?.user?.email) {
    loadHome(session.user.email);
  }
});