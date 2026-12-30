'use strict';

const GREETING_TEXT =
  "Welcome to Roopeswara's portfolio! I'm Vangimalla Roopeswara Sai Reddy, a Computer Science undergraduate at Amrita Vishwa Vidyapeetham, Chennai. Explore my full-stack apps, AWS cloud work, IoT builds, and IEEE research — or ask me anything below.";

const RESPONSES = {
  welcome: {
    text: GREETING_TEXT,
    bubble: "Welcome to Roopeswara's portfolio!",
    section: null
  },
  projects: {
    text:
      "I have built 9 engineering projects across full-stack, cloud, mobile, security, IoT, and algorithms — including Clear Air Window on AWS, the real-time IPL Auction simulator on Render, the Smart Attendance System using RFID and ESP32, a Secure Password Manager, and a Water Distribution Optimizer.",
    bubble: '9 projects: Clear Air Window, IPL Auction, Smart Attendance & more.',
    section: '#projects'
  },
  attendance: {
    text:
      'My Smart Attendance System uses an ESP32, MFRC522 RFID reader, and DS3231 RTC to log student IDs and automatically detect periods P1 through P7, with a 20 by 4 LCD, LEDs, buzzer, FastAPI plus MySQL backend, and a web dashboard with CSV export.',
    bubble: 'Smart Attendance: ESP32 + RFID + DS3231 + FastAPI + MySQL.',
    section: '#projects'
  },
  skills: {
    text:
      'My primary stack spans Java, Python, JavaScript, TypeScript, C, and SQL — plus React, React Native, Node.js, Express, FastAPI, Flask, MySQL, PostgreSQL, MongoDB, AWS Lambda, DynamoDB, Docker, and machine learning foundations with Scikit-learn and TensorFlow.',
    bubble: 'Stack: React, TypeScript, Python/FastAPI, Node.js, MySQL, AWS & AI.',
    section: '#skills'
  },
  research: {
    text:
      'I have published two peer-reviewed IEEE conference papers: first author at ICESIC 2026 on AI-powered visibility enhancement for safe driving, and co-author at ICRITO 2025 on symptom-based drug recommendation using machine learning.',
    bubble: '2 IEEE papers: ICESIC 2026 (first author) & ICRITO 2025.',
    section: '#research'
  },
  education: {
    text:
      'I am pursuing a B.Tech in Computer Science and Engineering at Amrita Vishwa Vidyapeetham, Chennai, from 2024 to 2028, alongside AICTE Edunet internships and four Oracle and AWS certifications.',
    bubble: 'B.Tech CSE (2024–2028), Amrita Vishwa Vidyapeetham, Chennai.',
    section: '#education'
  },
  contact: {
    text:
      'You can reach me directly at sairoopeswara7@gmail.com, on GitHub, on LinkedIn, or through the contact form below. I am open to software engineering, full-stack, and cloud internships.',
    bubble: 'Reach me at sairoopeswara7@gmail.com or via the contact form.',
    section: '#contact'
  },
  fallback: {
    text:
      "Welcome to Roopeswara's portfolio! You can ask me about my projects, Smart Attendance system, technical skills, IEEE research papers, education, internships, or how to contact me.",
    bubble: 'Ask about projects, skills, IEEE research, education, or contact!',
    section: null
  }
};

function matchTopic(question) {
  const q = question.toLowerCase();
  if (/(welcome|hello|hi|hey|who are you|about|intro|name)/.test(q)) return 'welcome';
  if (/(rfid|esp32|attendance|mfrc|ds3231|iot|hardware|arduino)/.test(q)) return 'attendance';
  if (/(project|build|app|ipl|clear air|bookstore|coffee|password|banking|water|daa|dsa|github|repo)/.test(q)) {
    return 'projects';
  }
  if (/(skill|stack|tech|language|python|java|react|aws|cloud|database|mysql|postgres|fastapi|node)/.test(q)) {
    return 'skills';
  }
  if (/(research|paper|ieee|scopus|publication|icesic|icrito|ml|ai|driving|drug)/.test(q)) {
    return 'research';
  }
  if (/(edu|college|amrita|degree|intern|cert|oracle|forage|study|school)/.test(q)) {
    return 'education';
  }
  if (/(contact|email|mail|hire|linkedin|reach|resume|cv|phone|internship)/.test(q)) {
    return 'contact';
  }
  return 'fallback';
}

const avatarCard = document.getElementById('avatarStageCard');
const bubbleTitle = document.getElementById('avatarBubbleTitle');
const bubbleText = document.getElementById('avatarBubbleText');
const speakBtn = document.getElementById('avatarSpeakBtn');
const speakLabel = document.getElementById('avatarSpeakLabel');
const stopBtn = document.getElementById('avatarStopBtn');
const voiceStatus = document.getElementById('avatarVoiceStatus');
const askForm = document.getElementById('avatarAskForm');
const askInput = document.getElementById('avatarAskInput');
const dockBtn = document.getElementById('avatarDockBtn');
const chips = Array.from(document.querySelectorAll('.avatar-chip'));

const speechSupported =
  typeof window !== 'undefined' &&
  'speechSynthesis' in window &&
  typeof window.SpeechSynthesisUtterance === 'function';

let isSpeaking = false;
let mouthTimer = null;
let fallbackSpeechTimer = null;
let mouthOpenLevel = 0;

function pickPreferredVoice() {
  if (!speechSupported) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return null;

  const preferredPatterns = [
    (v) => v.lang.toLowerCase() === 'en-in' && /prabhat|ravi|rishi|male|natural/i.test(v.name),
    (v) => v.lang.toLowerCase() === 'en-in',
    (v) => v.lang.toLowerCase().startsWith('en-gb') && /male|daniel|george|ryan/i.test(v.name),
    (v) => v.lang.toLowerCase().startsWith('en-us') && /guy|mark|david|matthew|alex|male/i.test(v.name),
    (v) => v.lang.toLowerCase().startsWith('en')
  ];

  for (const test of preferredPatterns) {
    const match = voices.find(test);
    if (match) return match;
  }
  return voices[0];
}

function setVisualSpeaking(active, level = 0) {
  isSpeaking = active;
  mouthOpenLevel = active ? Math.max(0, Math.min(1, level)) : 0;

  if (avatarCard) {
    avatarCard.classList.toggle('is-speaking', active);
    avatarCard.style.setProperty('--mouth-open', mouthOpenLevel.toFixed(3));
  }
  if (stopBtn) stopBtn.hidden = !active;
  if (speakLabel) speakLabel.textContent = active ? 'Speaking' : 'Play Greeting';
  if (speakBtn) speakBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
  if (dockBtn) dockBtn.classList.toggle('is-speaking', active);

  if (window.vrsr3D && typeof window.vrsr3D.setSpeaking === 'function') {
    window.vrsr3D.setSpeaking(active, mouthOpenLevel);
  }
}

function startMouthAnimation() {
  stopMouthAnimation();
  const startedAt = performance.now();
  mouthTimer = window.setInterval(() => {
    const t = (performance.now() - startedAt) / 1000;
    // Natural syllable cadence between 0.1 and 1.0
    const wave =
      Math.sin(t * 17.5) * 0.42 +
      Math.sin(t * 9.3 + 0.8) * 0.35 +
      Math.sin(t * 24.1) * 0.18 +
      0.52;
    const clamped = Math.max(0.05, Math.min(1, wave));
    setVisualSpeaking(true, clamped);
  }, 55);
}

function stopMouthAnimation() {
  if (mouthTimer) {
    window.clearInterval(mouthTimer);
    mouthTimer = null;
  }
  if (fallbackSpeechTimer) {
    window.clearTimeout(fallbackSpeechTimer);
    fallbackSpeechTimer = null;
  }
}

function stopSpeaking() {
  stopMouthAnimation();
  if (speechSupported) {
    try {
      window.speechSynthesis.cancel();
    } catch (_err) {
      // Ignore cancel errors
    }
  }
  setVisualSpeaking(false, 0);
}

function setBubble(heading, body) {
  if (bubbleTitle) bubbleTitle.textContent = heading;
  if (bubbleText) bubbleText.textContent = body;
}

function speakResponse(topicKey, customScroll = false) {
  const entry = RESPONSES[topicKey] || RESPONSES.fallback;
  stopSpeaking();
  setBubble(entry.bubble, entry.text);

  if (customScroll && entry.section) {
    const target = document.querySelector(entry.section);
    if (target) {
      const reduced =
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  }

  if (voiceStatus) {
    voiceStatus.textContent = speechSupported
      ? 'Speaking with browser voice synthesis.'
      : 'Voice playback unavailable in this browser — showing live caption.';
  }

  if (!speechSupported) {
    // Graceful animated visual caption fallback (~5s)
    startMouthAnimation();
    fallbackSpeechTimer = window.setTimeout(() => {
      stopSpeaking();
    }, 4800);
    return;
  }

  try {
    const utterance = new window.SpeechSynthesisUtterance(entry.text);
    const voice = pickPreferredVoice();
    if (voice) utterance.voice = voice;
    utterance.lang = voice ? voice.lang : 'en-IN';
    utterance.rate = 0.98;
    utterance.pitch = 1.0;

    utterance.onstart = () => {
      startMouthAnimation();
    };

    utterance.onboundary = () => {
      // Brief emphasis burst on word boundaries for livelier lip-sync
      setVisualSpeaking(true, 1.0);
    };

    utterance.onend = () => {
      stopMouthAnimation();
      setVisualSpeaking(false, 0);
      if (voiceStatus) voiceStatus.textContent = 'Ready — click a topic or press Play Greeting.';
    };

    utterance.onerror = () => {
      if (voiceStatus) {
        voiceStatus.textContent = 'Audio blocked or unavailable — showing greeting caption on screen.';
      }
      // Keep visual speaking mouth & 3D wave alive briefly so muted visitors still see the greeting
      if (fallbackSpeechTimer) window.clearTimeout(fallbackSpeechTimer);
      startMouthAnimation();
      fallbackSpeechTimer = window.setTimeout(() => {
        stopSpeaking();
      }, 4200);
    };

    // Start visual feedback right away so click feels instant
    startMouthAnimation();
    window.speechSynthesis.speak(utterance);

    // Safety cap if a browser silently never fires onstart/onend
    fallbackSpeechTimer = window.setTimeout(() => {
      if (isSpeaking && !window.speechSynthesis.speaking) {
        stopSpeaking();
      }
    }, 18000);
  } catch (_err) {
    startMouthAnimation();
    fallbackSpeechTimer = window.setTimeout(() => {
      stopSpeaking();
    }, 4200);
  }
}

function initAvatarHost() {
  if (!avatarCard) return;

  // Preload voice list when supported
  if (speechSupported && typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => {
      window.speechSynthesis.getVoices();
    };
  }

  if (speakBtn) {
    speakBtn.addEventListener('click', () => {
      if (isSpeaking) {
        stopSpeaking();
      } else {
        speakResponse('welcome', false);
      }
    });
  }

  if (stopBtn) {
    stopBtn.addEventListener('click', stopSpeaking);
  }

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const topic = chip.getAttribute('data-topic') || 'welcome';
      chips.forEach((c) => c.classList.toggle('is-active', c === chip));
      speakResponse(topic, topic !== 'welcome');
    });
  });

  if (askForm && askInput) {
    askForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const query = askInput.value.trim();
      if (!query) {
        speakResponse('welcome', false);
        return;
      }
      const topic = matchTopic(query);
      chips.forEach((c) => c.classList.toggle('is-active', c.getAttribute('data-topic') === topic));
      speakResponse(topic, false);
      askInput.value = '';
    });
  }

  // Floating mini-dock button appears after scrolling past the hero
  if (dockBtn) {
    const toggleDock = () => {
      dockBtn.classList.toggle('visible', window.scrollY > 520);
    };
    window.addEventListener('scroll', toggleDock, { passive: true });
    toggleDock();

    dockBtn.addEventListener('click', () => {
      if (isSpeaking) {
        stopSpeaking();
        return;
      }
      const hero = document.getElementById('home');
      const reduced =
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (hero) hero.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      speakResponse('welcome', false);
    });
  }

  // Stop speech cleanly on page unload
  window.addEventListener('pagehide', stopSpeaking);
}

window.vrsrAvatar = {
  speak: (topic = 'welcome') => speakResponse(topic, false),
  stop: stopSpeaking
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAvatarHost, { once: true });
} else {
  initAvatarHost();
}
