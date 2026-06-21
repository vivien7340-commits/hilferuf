const akten = [
  {
    type: 'mc',
    title: 'Der emotionale Koeder',
    dialog: 'Nova: "Dieser Post klingt absichtlich laut und panisch. Wenn du so etwas siehst, frag dich immer zuerst: Soll ich informiert werden - oder nur aufgeregt?"',
    evidenceType: 'html',
    evidence: `
      <div class="inline-graphic">
        <div class="mini-card">
          <span class="big">!!!</span>
          <strong>Skandal! Wacht auf!</strong>
          <p>Die Stadt fuehrt heimlich neue Regeln ein. Teile das sofort, bevor es geloescht wird!</p>
        </div>
      </div>
    `,
    question: 'Was ist hier das deutlichste Warnsignal?',
    options: [
      { text: 'Die Sprache arbeitet mit Druck, Panik und dem Aufruf zum sofortigen Teilen.', correct: true },
      { text: 'Die Meldung ist automatisch glaubwuerdig, weil sie sehr entschlossen klingt.', correct: false }
    ],
    learningTitle: 'Gelernt: Emotionen als Trick',
    learningText: 'Fake News wollen dich oft nicht informieren, sondern in Sekunden zu Wut, Angst oder hektischem Teilen treiben.'
  },
  {
    type: 'mc',
    title: 'Die URL-Falle',
    dialog: 'Nova: "Viele Falschmeldungen sehen auf den ersten Blick serioes aus. Aber die Adresse verraet oft mehr als die Schlagzeile."',
    evidenceType: 'html',
    evidence: `
      <div class="inline-graphic url-board">
        <div class="url-bar">https://nachrichten-heute-aktuell24.net/politik/live</div>
        <div class="url-bar">https://offizielle-stadtmeldung-klar.info/regierung</div>
        <div class="url-bar">https://tagesschau-sondermeldung-jetzt.co</div>
      </div>
    `,
    question: 'Worauf solltest du bei verdaechtigen Links besonders achten?',
    options: [
      { text: 'Auf ungewoehnliche Endungen, zusammengesetzte Fantasienamen und nachgemachte bekannte Marken.', correct: true },
      { text: 'Nur darauf, ob irgendwo das Wort "offiziell" im Link vorkommt.', correct: false }
    ],
    learningTitle: 'Gelernt: Links genau lesen',
    learningText: 'Dubiose Seiten kopieren oft Namen bekannter Medien. Schau auf die komplette Domain, nicht nur auf ein bekanntes Wort darin.'
  },
  {
    type: 'hotspot',
    title: 'Die Bildersuche',
    dialog: 'Nova: "Hier liegt ein angeblicher Nachrichtenartikel auf meinem Tisch. Irgendetwas daran ist faul. Finde drei Hinweise, die gegen die Glaubwuerdigkeit sprechen."',
    evidenceType: 'hotspot',
    image: 'akte3-bildersuche.png',
    question: 'Klicke auf drei auffaellige Stellen im Bild.',
    hotspots: [
      {
        id: 1,
        top: '13%', left: '31%', width: '34%', height: '12%',
        title: 'Reisserische Ueberschrift',
        explanation: 'Die Schlagzeile ist extrem uebertrieben und soll schockieren statt sachlich zu informieren.'
      },
      {
        id: 2,
        top: '26%', left: '31%', width: '22%', height: '10%',
        title: 'Unklare Quelle / Autor',
        explanation: 'Die Quelle wirkt dubios und die Autorzeile ist nicht besonders vertrauenswuerdig.'
      },
      {
        id: 3,
        top: '58%', left: '49%', width: '34%', height: '21%',
        title: 'Aufforderung zum Teilen',
        explanation: 'Die rote Box fordert zum schnellen Teilen auf. Das ist ein typischer Manipulationstrick.'
      }
    ],
    learningTitle: 'Gelernt: Hinweise im Gesamtbild lesen',
    learningText: 'Nicht nur Texte, auch Aufbau und Tonfall liefern Hinweise: Schock-Schlagzeilen, dubiose Quellen und Teil-Aufrufe sind starke Warnzeichen.'
  },
  {
    type: 'dragdrop',
    title: 'Wie sich Fake News verbreiten',
    dialog: 'Nova: "Eine Luege wird selten einfach nur gepostet. Meist gibt es einen typischen Weg, wie sie gross wird."',
    evidenceType: 'html',
    evidence: `
      <div class="inline-graphic">
        <div class="case-graphic-grid">
          <div class="mini-card"><span class="big">1</span><p>Erfundene Behauptung</p></div>
          <div class="mini-card"><span class="big">2</span><p>Viele Reaktionen</p></div>
          <div class="mini-card"><span class="big">3</span><p>Menschen teilen es weiter</p></div>
        </div>
      </div>
    `,
    question: 'Bringe die Verbreitung in eine sinnvolle Reihenfolge.',
    items: ['Menschen teilen die Meldung weiter', 'Jemand erfindet oder verdreht eine Behauptung', 'Plattformen zeigen die Meldung mehr Leuten', 'Die Meldung bekommt viele emotionale Reaktionen'],
    correctOrder: ['Jemand erfindet oder verdreht eine Behauptung', 'Die Meldung bekommt viele emotionale Reaktionen', 'Plattformen zeigen die Meldung mehr Leuten', 'Menschen teilen die Meldung weiter'],
    learningTitle: 'Gelernt: Reichweite entsteht in Schritten',
    learningText: 'Viele Falschmeldungen werden erst durch starke Reaktionen gross. Algorithmen verstaerken, was viel Aufmerksamkeit bekommt.'
  },
  {
    type: 'mc',
    title: 'Wem nuetzt die Luege?',
    dialog: 'Nova: "Ermittler fragen oft: Wer profitiert davon? Genau diese Frage hilft auch bei Fake News."',
    evidenceType: 'html',
    evidence: `
      <div class="inline-graphic">
        <div class="case-graphic-grid">
          <div class="mini-card"><span class="big">💰</span><p>Geld durch Klicks</p></div>
          <div class="mini-card"><span class="big">📣</span><p>Aufmerksamkeit</p></div>
          <div class="mini-card"><span class="big">🎯</span><p>Meinungen beeinflussen</p></div>
        </div>
      </div>
    `,
    question: 'Warum werden Fake News oft absichtlich verbreitet?',
    options: [
      { text: 'Um Geld, Aufmerksamkeit oder politischen Einfluss zu gewinnen.', correct: true },
      { text: 'Weil die meisten Menschen aus Versehen komplette Artikel erfinden.', correct: false }
    ],
    learningTitle: 'Gelernt: Hinter Fake News steckt oft ein Ziel',
    learningText: 'Falschmeldungen entstehen nicht immer zufaellig. Oft geht es um Reichweite, Geld, Stimmungsmache oder Einfluss.'
  },
  {
    type: 'mc',
    title: 'Fakt oder Meinung?',
    dialog: 'Nova: "Eine gute Detektivin trennt immer sauber zwischen messbaren Fakten und persoenlichen Bewertungen."',
    evidenceType: 'html',
    evidence: `
      <div class="inline-graphic">
        <div class="mini-card">
          <strong>Beispiel:</strong>
          <p>"Die Temperaturen sind heute 4 Grad hoeher als gestern. Das ist eine Katastrophe!"</p>
        </div>
      </div>
    `,
    question: 'Welcher Teil ist ein pruefbarer Fakt?',
    options: [
      { text: 'Dass es heute 4 Grad waermer ist als gestern.', correct: true },
      { text: 'Dass die Lage deshalb automatisch eine Katastrophe ist.', correct: false }
    ],
    learningTitle: 'Gelernt: Fakten sind pruefbar',
    learningText: 'Zahlen, Daten und konkrete Messwerte kann man nachpruefen. Wertungen wie "katastrophal" sind Meinungen oder Framings.'
  },
  {
    type: 'mc',
    title: 'Deepfake oder echt?',
    dialog: 'Nova: "Nicht jedes Bild oder Video zeigt die Wirklichkeit. Gerade bei KI-Inhalten lohnt sich ein zweiter Blick."',
    evidenceType: 'html',
    evidence: `
      <div class="inline-graphic deepfake-card">
        <div class="deepfake-box">
          <strong>Achte auf:</strong>
          <div class="tag-row">
            <span class="tag">Haende</span>
            <span class="tag">Hintergrund</span>
            <span class="tag">Text im Bild</span>
          </div>
        </div>
        <div class="deepfake-box">
          <strong>Typische Fehler:</strong>
          <div class="tag-row">
            <span class="tag">zu viele Finger</span>
            <span class="tag">krumme Brille</span>
            <span class="tag">unlogische Details</span>
          </div>
        </div>
      </div>
    `,
    question: 'Welcher Hinweis passt am besten zu einem KI-generierten Fake-Bild?',
    options: [
      { text: 'Unlogische Details wie seltsame Haende, schiefe Objekte oder unleserlicher Text im Hintergrund.', correct: true },
      { text: 'Dass das Bild automatisch alt aussieht oder in Schwarzweiss ist.', correct: false }
    ],
    learningTitle: 'Gelernt: KI-Bilder haben oft kleine Brueche',
    learningText: 'Viele manipulierte Bilder fallen nicht sofort auf. Achte auf Details, die in der echten Welt unlogisch wirken.'
  },
  {
    type: 'mc',
    title: 'Der Kettenbrief im Chat',
    dialog: 'Nova: "Viele Falschmeldungen verbreiten sich nicht ueber grosse Nachrichtenseiten, sondern ganz privat im Familienchat."',
    evidenceType: 'html',
    evidence: `
      <div class="inline-graphic">
        <div class="chat-bubble-demo">Bitte sofort an alle Kontakte weiterleiten! Das wird bald geloescht!</div>
      </div>
    `,
    question: 'Wie reagierst du am besten auf so einen Kettenbrief?',
    options: [
      { text: 'Nicht einfach weiterleiten, sondern erst pruefen und gegebenenfalls ruhig widersprechen.', correct: true },
      { text: 'Lieber schnell weiterschicken - sicher ist sicher.', correct: false }
    ],
    learningTitle: 'Gelernt: Nicht jeder Hinweis ist hilfreich',
    learningText: 'Gerade private Nachrichten wirken vertraulich. Das macht sie aber nicht automatisch wahr.'
  },
  {
    type: 'mc',
    title: 'Wie schuetzt du dich?',
    dialog: 'Nova: "Fake News komplett zu verhindern ist schwer. Aber du kannst viel tun, damit sie dich nicht so leicht erwischen."',
    evidenceType: 'html',
    evidence: `
      <div class="inline-graphic">
        <div class="case-graphic-grid">
          <div class="mini-card"><span class="big">⏸️</span><p>Kurz stoppen</p></div>
          <div class="mini-card"><span class="big">🔎</span><p>Quelle pruefen</p></div>
          <div class="mini-card"><span class="big">🧠</span><p>Kritisch denken</p></div>
        </div>
      </div>
    `,
    question: 'Welche Strategie hilft am meisten?',
    options: [
      { text: 'Nicht sofort reagieren, sondern Quelle, Datum und Kontext kurz pruefen.', correct: true },
      { text: 'Nur Schlagzeilen lesen und auf das eigene Bauchgefuehl vertrauen.', correct: false }
    ],
    learningTitle: 'Gelernt: Schutz beginnt mit einer Pause',
    learningText: 'Schon wenige Sekunden Nachdenken koennen verhindern, dass du auf eine Falschmeldung hereinfällst oder sie weiterverbreitest.'
  },
  {
    type: 'mc',
    title: 'Dein Faktencheck-Netzwerk',
    dialog: 'Nova: "Du musst nicht alles allein herausfinden. Gute Recherche lebt davon, starke Quellen zu kennen."',
    evidenceType: 'html',
    evidence: `
      <div class="inline-graphic">
        <div class="case-graphic-grid">
          <div class="mini-card"><span class="big">Correctiv</span><p>Faktencheck</p></div>
          <div class="mini-card"><span class="big">Mimikama</span><p>Netzgeruechte pruefen</p></div>
          <div class="mini-card"><span class="big">ARD</span><p>Faktenfinder</p></div>
        </div>
      </div>
    `,
    question: 'Welche Seiten koennen dir beim Pruefen helfen?',
    options: [
      { text: 'Zum Beispiel Correctiv, Mimikama und der ARD-Faktenfinder.', correct: true },
      { text: 'Vor allem anonyme Kommentare und wilde Geruechte ohne Quelle.', correct: false }
    ],
    learningTitle: 'Gelernt: Gute Quellen sparen Zeit',
    learningText: 'Professionelle Faktenchecker helfen dir, wenn du selbst unsicher bist. Wichtig ist, auf transparente Arbeitsweisen und nachvollziehbare Quellen zu achten.'
  }
];

const startBtn = document.getElementById('start-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const quizSection = document.getElementById('quiz-section');
const definitionSection = document.getElementById('definition-section');
const whySection = document.getElementById('why-important');
const profileSection = document.querySelector('.nova-profile');
const startArea = document.querySelector('.start-area');
const mainContainer = document.getElementById('main-container');
const hero = document.getElementById('hero');
const resultSection = document.getElementById('result-section');
const akteNumber = document.getElementById('akte-number');
const akteTitle = document.getElementById('akte-title');
const novaDialog = document.getElementById('nova-dialog');
const evidenceContainer = document.getElementById('evidence-container');
const questionText = document.getElementById('question-text');
const interactionContainer = document.getElementById('interaction-container');
const learningBlock = document.getElementById('learning-block');
const learningTitle = document.getElementById('learning-title');
const learningText = document.getElementById('learning-text');
const progressFill = document.getElementById('progress-fill');
const progressIcon = document.getElementById('progress-icon');
const bgMusic = document.getElementById('bg-music');
const musicToggle = document.getElementById('music-toggle');

let currentAkte = 0;
let musicRunning = false;

bgMusic.loop = true;

startBtn.addEventListener('click', () => {
  definitionSection.classList.add('hidden');
  whySection.classList.add('hidden');
  profileSection.classList.add('hidden');
  startArea.classList.add('hidden');
  quizSection.classList.remove('hidden');
  loadAkte();
  quizSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

  bgMusic.volume = 0.18;
  bgMusic.play().then(() => {
    musicRunning = true;
  }).catch(() => {});
});

musicToggle.addEventListener('click', () => {
  if (musicRunning) {
    bgMusic.pause();
    musicRunning = false;
    musicToggle.style.color = '#b9584d';
  } else {
    bgMusic.play().then(() => {
      musicRunning = true;
      musicToggle.style.color = '';
    }).catch(() => {});
  }
});

prevBtn.addEventListener('click', () => {
  if (currentAkte > 0) {
    currentAkte -= 1;
    loadAkte();
  }
});

nextBtn.addEventListener('click', () => {
  currentAkte += 1;
  if (currentAkte < akten.length) {
    loadAkte();
  } else {
    progressFill.style.width = '100%';
    progressIcon.style.left = '100%';
    setTimeout(() => {
      hero.classList.add('hidden');
      mainContainer.classList.add('hidden');
      resultSection.classList.remove('hidden');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 250);
  }
});

function loadAkte() {
  const akte = akten[currentAkte];

  learningBlock.classList.add('hidden');
  interactionContainer.innerHTML = '';
  evidenceContainer.innerHTML = '';

  prevBtn.classList.toggle('hidden', currentAkte === 0);
  akteNumber.textContent = `${currentAkte + 1}/${akten.length}`;
  akteTitle.textContent = akte.title;
  novaDialog.textContent = akte.dialog;
  questionText.textContent = akte.question;

  const progress = (currentAkte / akten.length) * 100;
  progressFill.style.width = `${progress}%`;
  progressIcon.style.left = `${progress}%`;

  renderEvidence(akte);

  if (akte.type === 'mc') renderMC(akte);
  if (akte.type === 'dragdrop') renderDragdrop(akte);
  if (akte.type === 'hotspot') renderHotspot(akte);
}

function renderEvidence(akte) {
  if (akte.evidenceType === 'html') {
    evidenceContainer.innerHTML = akte.evidence;
    return;
  }

  if (akte.evidenceType === 'hotspot') {
    const wrapper = document.createElement('div');
    wrapper.className = 'hotspot-wrapper';
    wrapper.innerHTML = `
      <div class="hotspot-stage" id="hotspot-stage">
        <img src="${akte.image}" alt="Hinweisbild fuer Akte 3" />
      </div>
      <div class="hotspot-status" id="hotspot-status">0 / ${akte.hotspots.length} Hinweise gefunden</div>
      <div class="hint-list" id="hint-list"></div>
    `;
    evidenceContainer.appendChild(wrapper);
  }
}

function renderMC(akte) {
  akte.options.forEach(option => {
    const button = document.createElement('button');
    button.className = 'option-btn';
    button.textContent = option.text;
    button.addEventListener('click', () => {
      const buttons = interactionContainer.querySelectorAll('.option-btn');
      buttons.forEach(btn => btn.disabled = true);

      if (option.correct) {
        button.classList.add('correct');
      } else {
        button.classList.add('wrong');
        const correctButton = Array.from(buttons).find(btn => btn.textContent === akte.options.find(opt => opt.correct).text);
        if (correctButton) correctButton.classList.add('correct');
      }
      showLearning(akte);
    });
    interactionContainer.appendChild(button);
  });
}

function renderDragdrop(akte) {
  const list = document.createElement('div');
  list.className = 'interaction-container';
  const items = [...akte.items].sort(() => Math.random() - 0.5);

  items.forEach((item, index) => {
    const row = document.createElement('div');
    row.className = 'option-btn draggable-row';
    row.draggable = true;
    row.innerHTML = `<strong>${index + 1}.</strong> <span>${item}</span>`;

    row.addEventListener('dragstart', () => row.classList.add('dragging'));
    row.addEventListener('dragend', () => {
      row.classList.remove('dragging');
      renumber(list);
    });

    list.appendChild(row);
  });

  list.addEventListener('dragover', event => {
    event.preventDefault();
    const after = getAfterElement(list, event.clientY);
    const dragging = list.querySelector('.dragging');
    if (!dragging) return;
    if (!after) list.appendChild(dragging);
    else list.insertBefore(dragging, after);
  });

  const checkBtn = document.createElement('button');
  checkBtn.className = 'btn btn-primary';
  checkBtn.textContent = 'Reihenfolge pruefen';
  checkBtn.addEventListener('click', () => {
    const current = Array.from(list.querySelectorAll('span')).map(el => el.textContent);
    if (JSON.stringify(current) === JSON.stringify(akte.correctOrder)) {
      showLearning(akte);
      checkBtn.textContent = 'Richtig geloest';
      checkBtn.disabled = true;
    } else {
      checkBtn.textContent = 'Noch nicht ganz - versuch es nochmal';
      setTimeout(() => { checkBtn.textContent = 'Reihenfolge pruefen'; }, 1600);
    }
  });

  interactionContainer.appendChild(list);
  interactionContainer.appendChild(checkBtn);
}

function getAfterElement(container, y) {
  const rows = [...container.querySelectorAll('.draggable-row:not(.dragging)')];
  return rows.reduce((closest, child) => {
    const box = child.getBoundingClientRect();
    const offset = y - box.top - box.height / 2;
    if (offset < 0 && offset > closest.offset) {
      return { offset, element: child };
    }
    return closest;
  }, { offset: Number.NEGATIVE_INFINITY }).element;
}

function renumber(container) {
  [...container.querySelectorAll('.draggable-row')].forEach((row, index) => {
    const strong = row.querySelector('strong');
    if (strong) strong.textContent = `${index + 1}.`;
  });
}

function renderHotspot(akte) {
  const stage = document.getElementById('hotspot-stage');
  const status = document.getElementById('hotspot-status');
  const hintList = document.getElementById('hint-list');

  let found = 0;

  akte.hotspots.forEach((spot, index) => {
    const hit = document.createElement('button');
    hit.type = 'button';
    hit.className = 'hotspot-hit';
    hit.style.top = spot.top;
    hit.style.left = spot.left;
    hit.style.width = spot.width;
    hit.style.height = spot.height;
    hit.setAttribute('aria-label', spot.title);
    hit.innerHTML = `<span class="hotspot-badge">✓</span>`;

    hit.addEventListener('click', () => {
      if (hit.classList.contains('found')) return;
      hit.classList.add('found');
      found += 1;
      status.textContent = `${found} / ${akte.hotspots.length} Hinweise gefunden`;

      const item = document.createElement('div');
      item.className = 'hint-item';
      item.innerHTML = `<strong>${spot.title}:</strong> ${spot.explanation}`;
      hintList.appendChild(item);

      if (found === akte.hotspots.length) {
        status.textContent = `Alle ${akte.hotspots.length} Hinweise gefunden`;
        showLearning(akte);
      }
    });

    stage.appendChild(hit);
  });

  interactionContainer.innerHTML = '<div class="hint-item"><strong>Tipp:</strong> Suche nach uebertriebener Sprache, einer fragwuerdigen Quelle und einer manipulativen Aufforderung.</div>';
}

function showLearning(akte) {
  learningTitle.textContent = akte.learningTitle;
  learningText.textContent = akte.learningText;
  learningBlock.classList.remove('hidden');
  learningBlock.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
