(function () {
  'use strict';

  // Crisp inline SVG icons (Lucide-inspired, zero external dependencies)
  const ICONS = {
    users: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    award: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>',
    calendarCheck: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="m9 16 2 2 4-4"/></svg>',
    briefcase: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
    wallet: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/></svg>',
    activity: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
    messageSquare: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    fileText: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
    database: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
    bookOpen: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    folder: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>',
    table: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/></svg>',
    monitor: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
    trendingDown: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></svg>',
    clock: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    barChart: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>',
    layers: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    search: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    zap: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    arrowDown: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></svg>',
    arrowRight: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>'
  };

  function henotesLogoSvg(lightText = false) {
    const textColor = lightText ? '#ffffff' : '#010f40';
    return `
      <span class="henotes-mark">
        <svg width="26" height="26" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="7" fill="#226ff8"/>
          <rect x="7" y="8" width="4" height="16" rx="1.5" fill="#ffffff"/>
          <rect x="21" y="8" width="4" height="16" rx="1.5" fill="#ffffff"/>
          <rect x="11" y="14" width="10" height="4" rx="1.5" fill="#00c6ff"/>
        </svg>
        <span style="font-family:var(--font-display);font-weight:800;font-size:14px;color:${textColor};letter-spacing:-0.01em;">HENOTES <span style="font-weight:600;color:#226ff8;">DATA DOSSIER</span></span>
      </span>
    `;
  }

  function chromeSlide({ num, kicker, title, subtitle = '', bodyHtml, softBg = false }) {
    return `
      <div class="slide-inner ${softBg ? 'bg-soft' : ''}">
        <div class="slide-top-accent"></div>
        <header class="slide-header">
          <div>
            <div class="slide-kicker">${kicker}</div>
            <h1 class="slide-title">${title}</h1>
            ${subtitle ? `<p class="slide-subtitle">${subtitle}</p>` : ''}
          </div>
        </header>
        <div class="slide-body">
          ${bodyHtml}
        </div>
        <footer class="slide-footer">
          <div class="slide-footer-brand">${henotesLogoSvg(false)}</div>
          <div>Day 1: Introduction to Data in Education &amp; School Management Systems &nbsp;|&nbsp; Slide ${num} of 17</div>
        </footer>
      </div>
    `;
  }

  window.DAY1_SLIDES = [
    // SLIDE 1
    {
      shortTitle: 'Title Slide',
      render: () => `
        <div class="slide-1">
          <div class="slide-1-left">
            <div class="slide-1-brand">${henotesLogoSvg(true)}</div>
            <div>
              <div class="slide-1-presents">Henotes Data Dossier Presents</div>
              <h1 class="slide-1-title">DATA CULTURE FOR EDUCATION PROFESSIONALS</h1>
              <p class="slide-1-tagline">Understanding, managing and using data to improve education.</p>
            </div>
            <div class="slide-1-meta">
              <div class="slide-1-day"><span>DAY 1:</span> Introduction to Data in Education and School Management Systems</div>
              <div class="slide-1-date">7th January 2027 &nbsp;|&nbsp; 2 Hours &nbsp;|&nbsp; Four-Day Professional Training</div>
            </div>
          </div>
          <div class="slide-1-right">
            <img src="slide imgs/slide 1 img.jpg" alt="Teacher and students in a modern African classroom with laptops and interactive display" />
          </div>
        </div>
      `,
      notes: {
        explain: 'Welcome participants warmly to Day 1 of the four-day Data Culture for Education Professionals programme hosted by Henotes Data Dossier. Set expectations for a practical, interactive 2-hour session.',
        talkingPoints: [
          'Introduce yourself and Henotes Data Dossier.',
          'Highlight that this programme is designed specifically for teachers, school administrators, and school owners—no technical background required.',
          'Outline the 4-day journey briefly: Day 1 covers data foundations and School Management Systems; Days 2–4 build practical skills with spreadsheets, analysis, and school reporting.'
        ],
        question: 'Before we begin, what is one thing you hope to take away from today’s session on school data?',
        transition: 'Let us start with a simple but important question about what happens in every school every single day.'
      }
    },

    // SLIDE 2
    {
      shortTitle: 'Why Data in Education?',
      render: () => chromeSlide({
        num: 2,
        kicker: 'Setting the Context',
        title: 'Every school generates data. But how much of it is being used?',
        bodyHtml: `
          <div class="grid-4-photos">
            <article class="photo-card">
              <div class="photo-card-img">
                <img src="slide imgs/slide 2 img.jpg" alt="Teacher checking student attendance register in classroom" />
              </div>
              <div class="photo-card-body">
                <span class="photo-card-tag">Daily Tracking</span>
                <h2 class="photo-card-title">Student Attendance</h2>
                <p class="photo-card-desc">Who comes to school regularly?</p>
              </div>
            </article>

            <article class="photo-card">
              <div class="photo-card-img">
                <img src="slide imgs/slide2-academics.jpg" alt="Students writing in exam notebooks in classroom" />
              </div>
              <div class="photo-card-body">
                <span class="photo-card-tag">Learning Outcomes</span>
                <h2 class="photo-card-title">Academic Performance</h2>
                <p class="photo-card-desc">Are students making progress?</p>
              </div>
            </article>

            <article class="photo-card">
              <div class="photo-card-img">
                <img src="slide imgs/slide2-finances.jpg" alt="School bursar reviewing fee receipts and ledger at desk" />
              </div>
              <div class="photo-card-body">
                <span class="photo-card-tag">Financial Health</span>
                <h2 class="photo-card-title">School Finances</h2>
                <p class="photo-card-desc">What fees have been paid or remain outstanding?</p>
              </div>
            </article>

            <article class="photo-card">
              <div class="photo-card-img">
                <img src="slide imgs/slide2-staff.jpg" alt="Teachers and school principal in a staff meeting" />
              </div>
              <div class="photo-card-body">
                <span class="photo-card-tag">Operations</span>
                <h2 class="photo-card-title">Staff Information</h2>
                <p class="photo-card-desc">How are staff and school activities managed?</p>
              </div>
            </article>
          </div>

          <div class="closing-banner">
            <div class="closing-banner-accent"></div>
            <div>Are we simply collecting this information, or are we using it to make better decisions?</div>
          </div>
        `
      }),
      notes: {
        explain: 'Point out that every school—whether nursery, primary, or secondary, large or small—already produces large amounts of information every week.',
        talkingPoints: [
          'Walk through the four areas: morning attendance registers, termly exam scores, bursar fee ledgers, and staff timetables/records.',
          'Emphasise the gap between collecting records (for compliance or filing) and actually using them to guide decisions.'
        ],
        question: 'In your school right now, which of these four areas is recorded most consistently—and which one is hardest to review when you need quick answers?',
        transition: 'To use data well, we first need to be clear on what data actually is—and what turns raw data into useful information.'
      }
    },

    // SLIDE 3
    {
      shortTitle: 'What Is Data?',
      render: () => chromeSlide({
        num: 3,
        kicker: 'Foundations',
        title: 'Data is more than just numbers.',
        bodyHtml: `
          <div class="slide-3-grid">
            <div class="panel-card">
              <div class="def-box">
                <div class="def-label">Definition</div>
                <div class="def-text">Data refers to recorded facts, observations and details about people, events, activities or situations.</div>
              </div>
              <div style="font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-muted);margin-bottom:10px;">Examples in Schools</div>
              <div class="chip-list">
                <div class="chip-item"><span class="chip-dot"></span>Student names and ages</div>
                <div class="chip-item"><span class="chip-dot"></span>Examination scores</div>
                <div class="chip-item"><span class="chip-dot"></span>Attendance records</div>
                <div class="chip-item"><span class="chip-dot"></span>School fee payments</div>
                <div class="chip-item"><span class="chip-dot"></span>Staff information</div>
                <div class="chip-item"><span class="chip-dot"></span>Parent feedback</div>
              </div>
            </div>

            <div class="panel-card-white">
              <div style="font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--blue);margin-bottom:14px;">From Raw Data to Information</div>
              <div class="transform-flow">
                <div class="transform-box transform-raw">
                  <div class="transform-tag">Raw Data</div>
                  <div class="raw-numbers">
                    <span class="raw-num">45</span>
                    <span class="raw-num">38</span>
                    <span class="raw-num">72</span>
                    <span class="raw-num">29</span>
                    <span class="raw-num">65</span>
                  </div>
                  <div class="transform-caption">Five students' examination scores.</div>
                </div>

                <div class="transform-arrow-row">
                  <span class="transform-pill">${ICONS.arrowDown} Organise and interpret</span>
                </div>

                <div class="transform-box transform-info">
                  <div class="transform-tag">Information</div>
                  <div class="info-metric">Average score: 49.8</div>
                  <div class="transform-caption">The group performed below the school's 50-point benchmark.</div>
                </div>
              </div>
            </div>
          </div>
        `
      }),
      notes: {
        explain: 'Clarify that data is not only mathematics or statistics—it includes names, dates, tick marks in a register, and parent comments.',
        talkingPoints: [
          'Use the 5 exam scores example: 45, 38, 72, 29, 65 sitting alone on a sheet do not immediately tell us how the class is doing.',
          'Once we organise and interpret them (average = 49.8 vs a 50-point benchmark), we get information that prompts action (e.g., extra support for the 29 and 38 scores).'
        ],
        question: 'Can you share an example of non-numerical data your school collects every week?',
        transition: 'When a school consistently turns data into information and action, it begins to build what we call a data culture.'
      }
    },

    // SLIDE 4
    {
      shortTitle: 'Understanding Data Culture',
      render: () => chromeSlide({
        num: 4,
        kicker: 'Culture & Mindset',
        title: 'Building a data culture in schools.',
        subtitle: 'A data culture exists when people within an organisation consistently use information to understand situations, monitor progress and make decisions.',
        bodyHtml: `
          <div class="stages-4-grid">
            <div class="stage-card">
              <div class="stage-num">1</div>
              <h2 class="stage-title">COLLECT</h2>
              <p class="stage-desc">Gather relevant and accurate school information.</p>
            </div>
            <div class="stage-card">
              <div class="stage-num">2</div>
              <h2 class="stage-title">ORGANISE</h2>
              <p class="stage-desc">Store and arrange records so they can be accessed and understood.</p>
            </div>
            <div class="stage-card">
              <div class="stage-num">3</div>
              <h2 class="stage-title">ANALYSE</h2>
              <p class="stage-desc">Examine information to identify patterns, problems and opportunities.</p>
            </div>
            <div class="stage-card">
              <div class="stage-num">4</div>
              <h2 class="stage-title">ACT</h2>
              <p class="stage-desc">Use findings to make informed decisions and improve outcomes.</p>
            </div>
          </div>

          <div class="callout-strip">
            A school does not build a data culture simply by buying software or installing computers. It builds one when people understand the value of information and use it responsibly in their everyday work.
          </div>
        `
      }),
      notes: {
        explain: 'Emphasise that data culture is about habits and people first, not just technology.',
        talkingPoints: [
          'Walk through the 4 stages: Collect -> Organise -> Analyse -> Act.',
          'Point out that many schools stop at Stage 1 (Collect) or Stage 2 (Organise) and never reach Stages 3 and 4.',
          'Reinforce the closing statement: buying a computer or software without staff buy-in does not create a data culture.'
        ],
        question: 'At which of these four stages does your school spend the most time, and where does the process usually slow down?',
        transition: 'Now let us map out all the different types of data a typical school generates.'
      }
    },

    // SLIDE 5
    {
      shortTitle: 'What Data Do Schools Generate?',
      render: () => chromeSlide({
        num: 5,
        kicker: 'School Data Landscape',
        title: 'What data do schools generate?',
        subtitle: 'Seven core categories of information produced across daily school operations.',
        bodyHtml: `
          <div class="grid-7-cats">
            <div class="cat-card">
              <div class="cat-icon">${ICONS.users}</div>
              <h2 class="cat-title">1. Student Information</h2>
              <p class="cat-desc">Admissions, demographics, guardian contacts, and class placement.</p>
            </div>
            <div class="cat-card">
              <div class="cat-icon">${ICONS.award}</div>
              <h2 class="cat-title">2. Academic Performance</h2>
              <p class="cat-desc">Classwork, continuous assessment, test scores, and termly results.</p>
            </div>
            <div class="cat-card">
              <div class="cat-icon">${ICONS.calendarCheck}</div>
              <h2 class="cat-title">3. Attendance</h2>
              <p class="cat-desc">Daily student presence, late arrivals, and excused or unexcused absences.</p>
            </div>
            <div class="cat-card">
              <div class="cat-icon">${ICONS.briefcase}</div>
              <h2 class="cat-title">4. Staff Information</h2>
              <p class="cat-desc">Teacher profiles, subject allocations, attendance, and responsibilities.</p>
            </div>
            <div class="cat-card">
              <div class="cat-icon">${ICONS.wallet}</div>
              <h2 class="cat-title">5. Financial Records</h2>
              <p class="cat-desc">Tuition billing, fee receipts, outstanding balances, and expenses.</p>
            </div>
            <div class="cat-card">
              <div class="cat-icon">${ICONS.activity}</div>
              <h2 class="cat-title">6. School Activities</h2>
              <p class="cat-desc">Timetables, clubs, sports, events, and co-curricular participation.</p>
            </div>
            <div class="cat-card">
              <div class="cat-icon">${ICONS.messageSquare}</div>
              <h2 class="cat-title">7. Parent Engagement</h2>
              <p class="cat-desc">PTA attendance, parent feedback, inquiries, and communication logs.</p>
            </div>
            <div class="cat-card cat-card-summary">
              <h2 class="cat-title">Connected Picture</h2>
              <p class="cat-desc">When these seven areas are linked, leadership gains a complete view of school health.</p>
            </div>
          </div>
        `
      }),
      notes: {
        explain: 'Give participants a structured view of the seven categories of school data so they see how wide school data is beyond just exam grades.',
        talkingPoints: [
          'Briefly describe each category and give a quick real-world example.',
          'Highlight how categories connect—for example, low attendance (3) often explains a drop in academic performance (2).'
        ],
        question: 'Are there any categories here that your school currently tracks informally rather than writing down consistently?',
        transition: 'Knowing what data we generate, let us look at where all of this information actually comes from.'
      }
    },

    // SLIDE 6
    {
      shortTitle: 'Sources of School Data',
      render: () => chromeSlide({
        num: 6,
        kicker: 'Data Inputs',
        title: 'Where does school data come from?',
        subtitle: 'Everyday school documents and interactions feed into a central school information system.',
        bodyHtml: `
          <div class="sources-layout">
            <div class="sources-list">
              <div class="source-item">
                <div class="source-icon">${ICONS.fileText}</div>
                <span>Admission forms</span>
              </div>
              <div class="source-item">
                <div class="source-icon">${ICONS.calendarCheck}</div>
                <span>Attendance registers</span>
              </div>
              <div class="source-item">
                <div class="source-icon">${ICONS.award}</div>
                <span>Examination records</span>
              </div>
              <div class="source-item">
                <div class="source-icon">${ICONS.wallet}</div>
                <span>Fee receipts &amp; payment records</span>
              </div>
              <div class="source-item">
                <div class="source-icon">${ICONS.briefcase}</div>
                <span>Staff records</span>
              </div>
              <div class="source-item">
                <div class="source-icon">${ICONS.messageSquare}</div>
                <span>Surveys and feedback</span>
              </div>
              <div class="source-item" style="grid-column: span 2;">
                <div class="source-icon">${ICONS.activity}</div>
                <span>School activity reports</span>
              </div>
            </div>

            <div class="sources-arrow">
              ${ICONS.arrowRight}
              <span>Feeds into</span>
            </div>

            <div class="central-hub">
              <div class="hub-icon">${ICONS.database}</div>
              <h2 class="hub-title">Central School Information System</h2>
              <p class="hub-desc">Brings records from every office and classroom into one organised, searchable place for timely decisions.</p>
            </div>
          </div>
        `
      }),
      notes: {
        explain: 'Show how data enters the school from multiple touchpoints—front desk, classrooms, exam office, and bursary.',
        talkingPoints: [
          'Every form filled by a parent or register ticked by a teacher is an input.',
          'Without a central system, each department keeps its own isolated records, making school-wide reporting slow.'
        ],
        question: 'If a parent asks today for their child’s attendance, latest test score, and fee balance, how many different places do you have to check?',
        transition: 'Let us examine the different ways schools currently manage these records.'
      }
    },

    // SLIDE 7
    {
      shortTitle: 'Current Management Approaches',
      render: () => chromeSlide({
        num: 7,
        kicker: 'Current Reality',
        title: 'How do schools currently manage this information?',
        bodyHtml: `
          <div class="slide-7-grid">
            <div class="approach-list">
              <div class="approach-item">
                <div class="approach-icon">${ICONS.bookOpen}</div>
                <div>
                  <h2 class="approach-title">Paper registers and exercise books</h2>
                  <p class="approach-desc">Familiar and accessible in classrooms for daily roll calls and mark sheets.</p>
                </div>
              </div>
              <div class="approach-item">
                <div class="approach-icon">${ICONS.folder}</div>
                <div>
                  <h2 class="approach-title">Physical files and folders</h2>
                  <p class="approach-desc">Stored in cabinets for admission forms, staff files, and printed receipts.</p>
                </div>
              </div>
              <div class="approach-item">
                <div class="approach-icon">${ICONS.table}</div>
                <div>
                  <h2 class="approach-title">Excel and spreadsheets</h2>
                  <p class="approach-desc">Used for compiling termly results, fee lists, and basic summaries.</p>
                </div>
              </div>
              <div class="approach-item">
                <div class="approach-icon">${ICONS.monitor}</div>
                <div>
                  <h2 class="approach-title">Digital school management platforms</h2>
                  <p class="approach-desc">Unified software connecting student, academic, attendance, and financial records.</p>
                </div>
              </div>
            </div>

            <div class="slide-7-right">
              <div class="slide-7-photo">
                <img src="slide imgs/slide7-records.jpg" alt="School administrator desk with physical folders, attendance register, and laptop spreadsheet" />
              </div>
              <div class="challenge-box">
                <h3>The Real Challenge: Scattered Information</h3>
                <p>Paper records are not automatically bad. The challenge arises when information is scattered across different files, locations, and people—making it slow to maintain, hard to retrieve, and difficult to use for timely decisions.</p>
              </div>
            </div>
          </div>
        `
      }),
      notes: {
        explain: 'Validate participants’ current methods—never dismiss paper records. Focus on the operational bottleneck of scattered data.',
        talkingPoints: [
          'Acknowledge that paper registers work well for quick classroom capture.',
          'Explain the real pain points: duplicate entry, lost files, damaged registers, or key information sitting on one person’s personal laptop.',
          'When records are scattered, retrieving a student’s 3-term history can take hours instead of seconds.'
        ],
        question: 'What happens in your school if the person who holds a particular spreadsheet or file is absent for a week?',
        transition: 'Once records are organised, how do we move from simply storing them to making real decisions?'
      }
    },

    // SLIDE 8
    {
      shortTitle: 'From Records to Decisions',
      render: () => chromeSlide({
        num: 8,
        kicker: 'Value Chain',
        title: 'Collecting data is only the beginning.',
        subtitle: 'Each step adds clarity and turns everyday school records into meaningful action.',
        bodyHtml: `
          <div class="progression-row">
            <div class="prog-step">
              <div class="prog-num">1</div>
              <div class="prog-label">Raw Data</div>
              <div class="prog-sub">Daily ticks &amp; entries</div>
            </div>
            <div class="prog-step">
              <div class="prog-num">2</div>
              <div class="prog-label">Organised Info</div>
              <div class="prog-sub">Weekly totals per student</div>
            </div>
            <div class="prog-step">
              <div class="prog-num">3</div>
              <div class="prog-label">Analysis</div>
              <div class="prog-sub">Spotting absence patterns</div>
            </div>
            <div class="prog-step">
              <div class="prog-num">4</div>
              <div class="prog-label">Insight</div>
              <div class="prog-sub">Understanding why it happens</div>
            </div>
            <div class="prog-step">
              <div class="prog-num">5</div>
              <div class="prog-label">Decision</div>
              <div class="prog-sub">Choosing an intervention</div>
            </div>
            <div class="prog-step is-final">
              <div class="prog-num">6</div>
              <div class="prog-label">Action</div>
              <div class="prog-sub">Supporting the student</div>
            </div>
          </div>

          <div class="example-card">
            <span class="example-badge">School Example: Attendance</span>
            <div class="example-flow">
              <div class="example-step">
                <strong>Records &amp; Information</strong>
                <span>Daily register shows a JSS 2 student missed 6 Mondays this term.</span>
              </div>
              <div class="example-step">
                <strong>Analysis &amp; Insight</strong>
                <span>Review reveals absences happen on market days and grades are dipping.</span>
              </div>
              <div class="example-step">
                <strong>Decision &amp; Action</strong>
                <span>School counsellor contacts parents early to arrange support before exams.</span>
              </div>
            </div>
          </div>
        `
      }),
      notes: {
        explain: 'Walk through the 6-step progression from Raw Data to Action using a concrete school scenario.',
        talkingPoints: [
          'Read each stage left to right: Raw Data -> Organised Information -> Analysis -> Insight -> Decision -> Action.',
          'Show how an attendance register is useless if nobody reviews it until the end of the term when the student has already failed.'
        ],
        question: 'In that attendance example, what could happen if the school waited until end-of-term report cards to notice those 6 missed Mondays?',
        transition: 'Let us look at four common school problems that structured data helps solve every term.'
      }
    },

    // SLIDE 9
    {
      shortTitle: 'Practical School Problems',
      render: () => chromeSlide({
        num: 9,
        kicker: 'Real-World Impact',
        title: 'Practical school problems data can help solve.',
        bodyHtml: `
          <div class="grid-2x2">
            <div class="scenario-card">
              <div class="scenario-icon">${ICONS.trendingDown}</div>
              <div>
                <div class="scenario-tag">01 &nbsp;|&nbsp; Academics</div>
                <h2 class="scenario-title">Student Performance</h2>
                <p class="scenario-desc">Identifying students whose academic performance is declining early enough to provide targeted tutoring or parent support.</p>
              </div>
            </div>

            <div class="scenario-card">
              <div class="scenario-icon">${ICONS.clock}</div>
              <div>
                <div class="scenario-tag">02 &nbsp;|&nbsp; Attendance</div>
                <h2 class="scenario-title">Attendance Monitoring</h2>
                <p class="scenario-desc">Monitoring students with frequent absences or late arrivals before disengagement leads to poor results or dropout.</p>
              </div>
            </div>

            <div class="scenario-card">
              <div class="scenario-icon">${ICONS.wallet}</div>
              <div>
                <div class="scenario-tag">03 &nbsp;|&nbsp; Finance</div>
                <h2 class="scenario-title">School Finances</h2>
                <p class="scenario-desc">Tracking outstanding fees and payment trends so school owners can plan budgets and follow up respectfully and accurately.</p>
              </div>
            </div>

            <div class="scenario-card">
              <div class="scenario-icon">${ICONS.barChart}</div>
              <div>
                <div class="scenario-tag">04 &nbsp;|&nbsp; Planning</div>
                <h2 class="scenario-title">Enrolment &amp; Capacity</h2>
                <p class="scenario-desc">Monitoring student population and class distribution to plan teacher allocation, classrooms, and learning materials.</p>
              </div>
            </div>
          </div>
        `
      }),
      notes: {
        explain: 'Connect data directly to the daily priorities of teachers, principals, bursars, and school owners.',
        talkingPoints: [
          'Teachers care about spotting struggling students early (1 & 2).',
          'School owners and bursars care about cash flow, fee follow-ups, and classroom planning (3 & 4).'
        ],
        question: 'Which of these four problems is the biggest priority in your school this term?',
        transition: 'How do we move through a problem systematically once we spot it? Let us look at a simple five-stage decision process.'
      }
    },

    // SLIDE 10
    {
      shortTitle: 'Better Decision-Making Process',
      render: () => chromeSlide({
        num: 10,
        kicker: 'Decision Framework',
        title: 'Turning information into better decisions.',
        bodyHtml: `
          <div class="stages-5-row">
            <div class="stage-5-card">
              <div class="stage-5-num">01</div>
              <h2 class="stage-5-title">Identify a problem</h2>
              <p class="stage-5-desc">Notice a clear issue or question that needs attention.</p>
            </div>
            <div class="stage-5-card">
              <div class="stage-5-num">02</div>
              <h2 class="stage-5-title">Examine available information</h2>
              <p class="stage-5-desc">Check accurate records rather than relying on guesses.</p>
            </div>
            <div class="stage-5-card">
              <div class="stage-5-num">03</div>
              <h2 class="stage-5-title">Understand possible causes</h2>
              <p class="stage-5-desc">Look for patterns and ask why the issue is occurring.</p>
            </div>
            <div class="stage-5-card">
              <div class="stage-5-num">04</div>
              <h2 class="stage-5-title">Decide on an appropriate action</h2>
              <p class="stage-5-desc">Choose a practical response with clear ownership.</p>
            </div>
            <div class="stage-5-card">
              <div class="stage-5-num">05</div>
              <h2 class="stage-5-title">Monitor the outcome</h2>
              <p class="stage-5-desc">Track follow-up records to verify improvement.</p>
            </div>
          </div>

          <div class="case-study-box">
            <div class="case-study-title">Practical Example: Addressing Frequent Student Absenteeism</div>
            <div class="case-study-steps">
              <div class="case-step"><strong>1. Identify</strong>Primary 5 attendance drops below 80% in Week 4.</div>
              <div class="case-step"><strong>2. Examine</strong>Registers show 6 students account for most absences.</div>
              <div class="case-step"><strong>3. Causes</strong>Calls reveal transport delays and minor illness.</div>
              <div class="case-step"><strong>4. Action</strong>Meet parents and adjust morning check-in support.</div>
              <div class="case-step"><strong>5. Monitor</strong>Review attendance weekly; rate rises to 94%.</div>
            </div>
          </div>
        `
      }),
      notes: {
        explain: 'Give participants a repeatable 5-step habit they can apply to any school challenge.',
        talkingPoints: [
          'Emphasise Stage 2 (Examine available information) and Stage 5 (Monitor the outcome)—many decisions fail because nobody checks whether the action actually worked.',
          'Walk through the Primary 5 absenteeism case study step by step.'
        ],
        question: 'When your school takes action on a problem, do you usually have a way to check the numbers 3–4 weeks later to see if it worked?',
        transition: 'Now let us explore the technology that brings all of these records and workflows together: a School Management System.'
      }
    },

    // SLIDE 11
    {
      shortTitle: 'What Is an SMS?',
      render: () => chromeSlide({
        num: 11,
        kicker: 'Digital Systems',
        title: 'Bringing school operations together through technology.',
        bodyHtml: `
          <div class="slide-11-grid">
            <div>
              <div class="def-box" style="margin-bottom:20px;">
                <div class="def-label">What is a School Management System (SMS)?</div>
                <div class="def-text" style="font-size:18px;">A School Management System (SMS) is a digital platform that helps schools manage their administrative, academic and operational activities in one organised environment.</div>
              </div>
              <div class="sms-diagram">
                <div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.07em;color:var(--blue);">Connected Environment</div>
                <div style="font-size:15px;color:var(--text-body);line-height:1.5;">Instead of keeping separate notebooks, disconnected spreadsheets, and paper files across different offices, an SMS links core school modules together.</div>
                <div class="sms-pills">
                  <div class="sms-pill">Administration</div>
                  <div class="sms-pill">Academics</div>
                  <div class="sms-pill">Finance</div>
                  <div class="sms-pill">Attendance</div>
                  <div class="sms-pill">Communication</div>
                  <div class="sms-pill">Reporting</div>
                </div>
              </div>
            </div>

            <div class="sms-photo-frame" style="height:400px;">
              <img src="slide imgs/slide11-sms.jpg" alt="School administrator using a digital School Management System on a laptop" />
            </div>
          </div>
        `
      }),
      notes: {
        explain: 'Introduce the concept of a School Management System (SMS) in plain, non-technical language.',
        talkingPoints: [
          'Think of an SMS as a digital school office where student profiles, attendance, grades, and fees all live under one roof.',
          'Clarify that it supports teachers and administrators—it does not replace their judgment.'
        ],
        question: 'Has anyone here used a School Management System before? What was your experience?',
        transition: 'Let us look closely at the specific modules an SMS can manage for a school.'
      }
    },

    // SLIDE 12
    {
      shortTitle: 'SMS Modules',
      render: () => chromeSlide({
        num: 12,
        kicker: 'System Capabilities',
        title: 'What can a School Management System manage?',
        subtitle: 'Eight core modules working together in a unified school dashboard.',
        bodyHtml: `
          <div class="grid-4x2">
            <div class="module-card">
              <div class="module-top">
                <div class="module-icon">${ICONS.users}</div>
                <span class="module-badge">Module 1</span>
              </div>
              <h2 class="module-title">Student Records</h2>
              <p class="module-desc">Centralised student profiles, admissions, class history, and guardian details.</p>
            </div>

            <div class="module-card">
              <div class="module-top">
                <div class="module-icon">${ICONS.calendarCheck}</div>
                <span class="module-badge">Module 2</span>
              </div>
              <h2 class="module-title">Attendance Management</h2>
              <p class="module-desc">Digital roll calls with instant summaries of absences and patterns.</p>
            </div>

            <div class="module-card">
              <div class="module-top">
                <div class="module-icon">${ICONS.award}</div>
                <span class="module-badge">Module 3</span>
              </div>
              <h2 class="module-title">Academic Records &amp; Results</h2>
              <p class="module-desc">Continuous assessment, exam score entry, grading, and report cards.</p>
            </div>

            <div class="module-card">
              <div class="module-top">
                <div class="module-icon">${ICONS.wallet}</div>
                <span class="module-badge">Module 4</span>
              </div>
              <h2 class="module-title">Fees and Payments</h2>
              <p class="module-desc">Invoicing, payment tracking, receipts, and outstanding balance lists.</p>
            </div>

            <div class="module-card">
              <div class="module-top">
                <div class="module-icon">${ICONS.briefcase}</div>
                <span class="module-badge">Module 5</span>
              </div>
              <h2 class="module-title">Staff Information</h2>
              <p class="module-desc">Staff directory, roles, subject assignments, and leave records.</p>
            </div>

            <div class="module-card">
              <div class="module-top">
                <div class="module-icon">${ICONS.layers}</div>
                <span class="module-badge">Module 6</span>
              </div>
              <h2 class="module-title">Timetables &amp; Classes</h2>
              <p class="module-desc">Class schedules, subject allocations, and term calendar organisation.</p>
            </div>

            <div class="module-card">
              <div class="module-top">
                <div class="module-icon">${ICONS.messageSquare}</div>
                <span class="module-badge">Module 7</span>
              </div>
              <h2 class="module-title">Parent &amp; Staff Comms</h2>
              <p class="module-desc">Timely announcements, fee reminders, and academic updates.</p>
            </div>

            <div class="module-card">
              <div class="module-top">
                <div class="module-icon">${ICONS.barChart}</div>
                <span class="module-badge">Module 8</span>
              </div>
              <h2 class="module-title">Reports and Analytics</h2>
              <p class="module-desc">Clear summaries of enrolment, attendance, finances, and results.</p>
            </div>
          </div>
        `
      }),
      notes: {
        explain: 'Walk through the 8 modules as a dashboard overview, showing how different staff members use different parts of the same system.',
        talkingPoints: [
          'Teachers interact mostly with Attendance, Academic Records, and Timetables.',
          'Bursars use Fees and Payments; leadership uses Reports and Analytics.'
        ],
        question: 'Which two or three modules here would save your team the most time right now?',
        transition: 'Why do schools adopt these digital tools? Let us summarise the practical benefits.'
      }
    },

    // SLIDE 13
    {
      shortTitle: 'Benefits of Digital SMS',
      render: () => chromeSlide({
        num: 13,
        kicker: 'Why Go Digital',
        title: 'Benefits of digital school management.',
        bodyHtml: `
          <div class="benefits-grid">
            <div class="benefit-card">
              <div class="benefit-icon">${ICONS.database}</div>
              <h2 class="benefit-title">Centralised records</h2>
              <p class="benefit-desc">All student, staff, and financial records stored in one reliable place.</p>
            </div>
            <div class="benefit-card">
              <div class="benefit-icon">${ICONS.search}</div>
              <h2 class="benefit-title">Easier access to info</h2>
              <p class="benefit-desc">Retrieve any student’s history or fee status in seconds, not hours.</p>
            </div>
            <div class="benefit-card">
              <div class="benefit-icon">${ICONS.zap}</div>
              <h2 class="benefit-title">Less manual work</h2>
              <p class="benefit-desc">Reduce repetitive copying of names, totals, and report card calculations.</p>
            </div>
            <div class="benefit-card">
              <div class="benefit-icon">${ICONS.folder}</div>
              <h2 class="benefit-title">Better organisation</h2>
              <p class="benefit-desc">Consistent record structure across terms, classes, and departments.</p>
            </div>
            <div class="benefit-card">
              <div class="benefit-icon">${ICONS.messageSquare}</div>
              <h2 class="benefit-title">Improved communication</h2>
              <p class="benefit-desc">Keep parents and staff informed with accurate, timely updates.</p>
            </div>
            <div class="benefit-card">
              <div class="benefit-icon">${ICONS.fileText}</div>
              <h2 class="benefit-title">Easier reporting</h2>
              <p class="benefit-desc">Generate termly summaries and compliance reports with far less stress.</p>
            </div>
            <div class="benefit-card">
              <div class="benefit-icon">${ICONS.barChart}</div>
              <h2 class="benefit-title">Informed decisions</h2>
              <p class="benefit-desc">Spot trends early and act on real evidence rather than guesswork.</p>
            </div>
            <div class="benefit-card benefit-card-highlight">
              <h2 class="benefit-title">Time Back for Teaching</h2>
              <p class="benefit-desc">Less paperwork means teachers and leaders can focus more on students.</p>
            </div>
          </div>
        `
      }),
      notes: {
        explain: 'Highlight how digital school management directly reduces administrative fatigue, especially at the end of each term.',
        talkingPoints: [
          'Teachers often spend days manually calculating averages and writing report cards—digital tools cut that time dramatically.',
          'Centralised records also protect institutional memory when staff members change.'
        ],
        question: 'How many days does it currently take your school to compile and verify end-of-term results?',
        transition: 'At the same time, it is important to compare manual and digital approaches honestly and realistically.'
      }
    },

    // SLIDE 14
    {
      shortTitle: 'Manual vs Digital',
      render: () => chromeSlide({
        num: 14,
        kicker: 'Balanced Comparison',
        title: 'Manual recordkeeping vs digital school management.',
        bodyHtml: `
          <div class="compare-grid">
            <div class="compare-col compare-manual">
              <div class="compare-header">${ICONS.bookOpen} MANUAL RECORDKEEPING</div>
              <div class="compare-list">
                <div class="compare-item"><span class="chip-dot" style="background:#64748b;"></span>Physical registers and files</div>
                <div class="compare-item"><span class="chip-dot" style="background:#64748b;"></span>Manual record updates</div>
                <div class="compare-item"><span class="chip-dot" style="background:#64748b;"></span>Searching through documents</div>
                <div class="compare-item"><span class="chip-dot" style="background:#64748b;"></span>Repeated data entry</div>
                <div class="compare-item"><span class="chip-dot" style="background:#64748b;"></span>Reports prepared manually</div>
              </div>
            </div>

            <div class="compare-col compare-digital">
              <div class="compare-header">${ICONS.monitor} DIGITAL SCHOOL MANAGEMENT</div>
              <div class="compare-list">
                <div class="compare-item"><span class="chip-dot"></span>Organised electronic records</div>
                <div class="compare-item"><span class="chip-dot"></span>Easier record updates</div>
                <div class="compare-item"><span class="chip-dot"></span>Searchable information</div>
                <div class="compare-item"><span class="chip-dot"></span>Connected information management</div>
                <div class="compare-item"><span class="chip-dot"></span>Faster reporting and access to summaries</div>
              </div>
            </div>
          </div>

          <div class="compare-note">
            Important: Digital systems improve speed and organisation, but they do not automatically eliminate errors. Accurate data still depends on careful entry, clear processes, and responsible people.
          </div>
        `
      }),
      notes: {
        explain: 'Present a balanced comparison without overselling technology as a magic fix.',
        talkingPoints: [
          'Walk through each row comparing manual workflows with digital workflows.',
          'Stress the "garbage in, garbage out" principle: if wrong scores or names are typed into a digital system, the reports will still be wrong.'
        ],
        question: 'What habits or checks does a school need in place so that digital records stay accurate?',
        transition: 'Now that we understand what a School Management System is and how it compares to manual processes, let us see one in action.'
      }
    },

    // SLIDE 15
    {
      shortTitle: 'Practical Demonstration',
      render: () => `
        <div class="demo-slide">
          <div class="demo-badge">Live Platform Walkthrough</div>
          <h1 class="demo-title">Let's explore a School Management System.</h1>
          <p class="demo-subtitle">Seeing how schools can manage information digitally.</p>
          <div class="laurevo-card">
            <div class="laurevo-mark">L</div>
            <div>
              <div class="laurevo-name">Laurevo</div>
              <div class="laurevo-sub">Switching to live platform demonstration</div>
            </div>
          </div>
          <p class="demo-hint">Presenter note: Exit or switch window to demonstrate Laurevo live.</p>
        </div>
      `,
      notes: {
        explain: 'Signal clearly that you are pausing the slides to switch screens and demonstrate the live Laurevo School Management System.',
        talkingPoints: [
          'Switch your screen share to the live Laurevo platform.',
          'Show participants how the concepts discussed today—student records, attendance, academics, fees, and reports—look in a real system.',
          'Return to Slide 16 after the live walkthrough.'
        ],
        question: 'As you watch the live demonstration, note one feature that could immediately simplify a daily task in your school.',
        transition: 'Welcome back from the live walkthrough. Let us reflect together on how your own school manages its information.'
      }
    },

    // SLIDE 16
    {
      shortTitle: "Let's Discuss",
      render: () => chromeSlide({
        num: 16,
        kicker: 'Group Reflection',
        title: 'How does your school currently manage its information?',
        bodyHtml: `
          <div class="discuss-list">
            <div class="discuss-item">
              <div class="discuss-num">1</div>
              <div class="discuss-question">How does your school currently manage student and academic records?</div>
            </div>
            <div class="discuss-item">
              <div class="discuss-num">2</div>
              <div class="discuss-question">What information is most difficult to manage?</div>
            </div>
            <div class="discuss-item">
              <div class="discuss-num">3</div>
              <div class="discuss-question">What would you like to improve about your school's recordkeeping and information management?</div>
            </div>
          </div>
        `
      }),
      notes: {
        explain: 'Facilitate an open, practical 10–15 minute discussion. Invite 3–4 participants from different roles (teacher, administrator, owner) to share.',
        talkingPoints: [
          'Encourage honest sharing—there are no wrong answers.',
          'Listen for common themes (lost registers, slow result compilation, fee tracking headaches) and connect them back to today’s concepts.'
        ],
        question: 'Use the three questions on the slide one by one to guide the group conversation.',
        transition: 'Thank you for sharing your experiences. Let us wrap up Day 1 with our key takeaways and a look at Day 2.'
      }
    },

    // SLIDE 17
    {
      shortTitle: 'Key Takeaways',
      render: () => chromeSlide({
        num: 17,
        kicker: 'Day 1 Summary',
        title: 'What have we learned today?',
        bodyHtml: `
          <div class="takeaways-layout">
            <div class="takeaway-list">
              <div class="takeaway-item">
                <div class="takeaway-check">${ICONS.check}</div>
                <span>Schools generate valuable data every day.</span>
              </div>
              <div class="takeaway-item">
                <div class="takeaway-check">${ICONS.check}</div>
                <span>Data becomes useful when properly managed and interpreted.</span>
              </div>
              <div class="takeaway-item">
                <div class="takeaway-check">${ICONS.check}</div>
                <span>Better information supports better decisions.</span>
              </div>
              <div class="takeaway-item">
                <div class="takeaway-check">${ICONS.check}</div>
                <span>Digital systems can improve school operations.</span>
              </div>
              <div class="takeaway-item">
                <div class="takeaway-check">${ICONS.check}</div>
                <span>Building a data culture requires people, processes and appropriate tools.</span>
              </div>
            </div>

            <div class="takeaway-right">
              <div class="motto-card">
                <div class="motto-label">Core Principle</div>
                <div class="motto-text">Better information.<br/>Better decisions.<br/>Better schools.</div>
              </div>
              <div class="next-day-card">
                <div class="next-day-label">Coming Up Next</div>
                <div class="next-day-title">DAY 2: Working with School Data Using Google Sheets.</div>
              </div>
            </div>
          </div>
        `
      }),
      notes: {
        explain: 'Recap the five core takeaways from Day 1 and preview Day 2 so participants leave motivated and prepared.',
        talkingPoints: [
          'Reinforce the closing motto: Better information. Better decisions. Better schools.',
          'Remind participants to have access to Google Sheets for Day 2, where we will get hands-on with cleaning, organising, and analysing sample school data.'
        ],
        question: 'What is one small change you can start making in your school’s recordkeeping before Day 2?',
        transition: 'Thank you for participating in Day 1 of Henotes Data Dossier’s Data Culture for Education Professionals. See you on Day 2!'
      }
    }
  ];
})();
