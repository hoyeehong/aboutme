(function () {
  'use strict';

  var THEME_STORAGE_KEY = 'yh_portfolio_theme';
  var EMAIL_ADDRESS = 'yeehong91@gmail.com';
  var toastTimer = null;
  var lastFocusedElement = null;

  /* ========================================================================
     Structured Reader Content (Upcoming Field Notes + Live GitHub Projects)
     ======================================================================== */

  var READER_ENTRIES = {
    'note-vulnerability-triage': {
      meta: ['Coming Soon · Dec 2026', 'Agentic Systems', 'Field Note Draft'],
      title: 'Automating Vulnerability Triage Across Tenable, ServiceNow & Power BI',
      summary:
        'A forthcoming write-up from my Phase 2 industry attachment at Tokio Marine Asia under the SIT × NVIDIA AI Centre (SNAIC) AI Programme. Focused on replacing manual, judgement-heavy vulnerability triage with a defined, automatable workflow.',
      sectionHeading: 'Planned Outline',
      bullets: [
        {
          lead: 'Mapping the manual workflow first:',
          text: 'How decomposing human analyst decisions across Tenable scan outputs and ServiceNow tickets surfaced which steps belong to deterministic rules versus LLM reasoning.'
        },
        {
          lead: 'Bridging security data to reporting:',
          text: 'Structuring normalized outputs that feed cleanly into the Microsoft reporting layer (Power BI and Excel) without breaking downstream audit trails.'
        },
        {
          lead: 'Governance & human handoffs:',
          text: 'Keeping edge cases visible for security engineers instead of letting silent automation errors slip into remediation queues.'
        }
      ],
      ctaPrimary: { label: 'Ask about this work', href: '/contact', external: false },
      ctaSecondary: { label: 'Read SNAIC background', href: '/about', external: false }
    },

    'note-deterministic-guardrails': {
      meta: ['Coming Soon · Dec 2026', 'RAG & Evaluation', 'Field Note Draft'],
      title: 'Why Deterministic Guardrails Beat Prompt-Only Agents',
      summary:
        'Lessons from building document and reconciliation workflows where hallucinated numbers or loose JSON outputs are unacceptable. Draws directly from engineering the Agentic Utility Bill Reconciliation Pipeline.',
      sectionHeading: 'Planned Outline',
      bullets: [
        {
          lead: 'Strict boundaries for multimodal extraction:',
          text: 'Pairing Gemini Vision OCR with prompt-injection guardrails and strict Pydantic/JSON schemas before extracted values touch business logic.'
        },
        {
          lead: 'Code over prose for arithmetic:',
          text: 'Delegating all billing calculations and discrepancy checks to deterministic Python tools so model variance never contaminates financial totals.'
        },
        {
          lead: 'Multi-provider resilience:',
          text: 'Using LiteLLM failover across Gemini, Claude, and GPT without rewriting orchestration code.'
        }
      ],
      ctaPrimary: { label: 'See the live repo', href: 'https://github.com/hoyeehong/yh-utility-app', external: true },
      ctaSecondary: { label: 'Discuss this topic', href: '/contact', external: false }
    },

    'note-ci-eval-harness': {
      meta: ['Coming Soon · Dec 2026', 'Engineering', 'Field Note Draft'],
      title: 'CI Evaluation Harnesses for Non-Deterministic AI Systems',
      summary:
        'How six years of QA platform and backend engineering shaped the way I test retrieval and agentic pipelines—treating golden datasets, recall metrics, and traces as first-class CI gates.',
      sectionHeading: 'Planned Outline',
      bullets: [
        {
          lead: 'Retrieval metrics that catch regressions early:',
          text: 'Measuring ceiling-normalized recall and context density across hybrid vector + lexical indexes rather than relying on eyeball spot-checks.'
        },
        {
          lead: 'Combining deterministic & LLM tests:',
          text: 'Pairing 270+ unit/integration tests and mypy --strict checks with LLM-as-judge evaluations on pull requests.'
        },
        {
          lead: 'End-to-end observability:',
          text: 'Instrumenting OpenTelemetry spans into Arize AX so production latency, tool errors, and retrieval drift are debuggable.'
        }
      ],
      ctaPrimary: { label: 'Inspect eval repo', href: 'https://github.com/hoyeehong/aisg-flowise-rag-agent-gcp', external: true },
      ctaSecondary: { label: 'Get in touch', href: '/contact', external: false }
    },

    'note-data-to-applied-ai': {
      meta: ['Coming Soon · Dec 2026', 'Career', 'Field Note Draft'],
      title: 'From 6 Years of Data Engineering to Applied AI at SNAIC',
      summary:
        'Reflections on transitioning from Databricks medallion pipelines, QA automation, and backend microservices into Applied AI through the SNAIC AI Programme.',
      sectionHeading: 'Planned Outline',
      bullets: [
        {
          lead: 'Why data engineering is a head start in RAG:',
          text: 'Chunking, deduplication, schema evolution, and row-level security mirror the exact problems solved in production data platforms.'
        },
        {
          lead: 'Inside SNAIC Phase 1 & Phase 2:',
          text: 'Balancing intensive NVIDIA DLI labs and daily bootcamp builds with real enterprise constraints during the Tokio Marine Asia attachment.'
        },
        {
          lead: 'What I am looking for next:',
          text: 'Joining a team from mid-December 2026 where production engineering rigour and applied AI capabilities work hand in hand.'
        }
      ],
      ctaPrimary: { label: 'Read full background', href: '/about', external: false },
      ctaSecondary: { label: 'Let’s chat', href: '/contact', external: false }
    },

    'project-policy-rag': {
      meta: ['Live on GitHub', 'AISG Capstone', 'RAG & Evaluation'],
      title: 'Multi-Agent Policy Research & Brief Generation',
      summary:
        'Prototyped a human-in-the-loop (HITL) research workflow in Flowise Agentflow v2 and re-platformed it into a production FastAPI + LangGraph service built for traceable policy analysis.',
      sectionHeading: 'Architecture & Engineering Highlights',
      bullets: [
        {
          lead: 'Orchestration & HITL gates:',
          text: 'Migrated from Flowise Agentflow v2 prototypes to FastAPI + LangGraph with durable human review checkpoints before final brief generation.'
        },
        {
          lead: 'Hybrid retrieval at higher context density:',
          text: 'Combined Cloud SQL pgvector HNSW cosine similarity with GIN lexical search using Reciprocal Rank Fusion (RRF) and MMR diversification, quadrupling context density from 177 to 2,400+ characters.'
        },
        {
          lead: 'Ingestion, privacy & multi-tenancy:',
          text: 'Event-driven GCP Pub/Sub ingestion pipeline with Microsoft Presidio PII redaction, PostgreSQL Row-Level Security (RLS), and SHA-256 content deduplication.'
        },
        {
          lead: 'Automated CI quality & observability:',
          text: 'CI evaluation harness scoring ceiling-normalized recall alongside 272 automated tests, mypy --strict, Cosign image signing, and Arize AX + OpenTelemetry tracing.'
        }
      ],
      ctaPrimary: {
        label: 'View on GitHub',
        href: 'https://github.com/hoyeehong/aisg-flowise-rag-agent-gcp',
        external: true
      },
      ctaSecondary: { label: 'Discuss architecture', href: '/contact', external: false }
    },

    'project-utility-reconciliation': {
      meta: ['Live on GitHub', 'Personal Project', 'Agentic Systems'],
      title: 'Agentic Utility Bill Reconciliation Pipeline',
      summary:
        'A tool-augmented, multi-model agentic pipeline packaged as microservices (utility-adk-backend) using Google Agent Development Kit (ADK), React/Next.js, and FastAPI on Google Cloud Run.',
      sectionHeading: 'Architecture & Engineering Highlights',
      bullets: [
        {
          lead: 'Tool-augmented single-agent architecture:',
          text: 'Structured discrete backend stages for multimodal OCR scanning, deterministic tool execution, and evaluation suites without unnecessary multi-agent overhead.'
        },
        {
          lead: 'Guarded multimodal extraction:',
          text: 'Gemini Vision OCR paired with prompt-injection guardrails and strict JSON schema validation to normalize utility bill line items.'
        },
        {
          lead: 'Deterministic billing arithmetic:',
          text: 'All reconciliation totals and variance checks run in deterministic Python functions so OCR or LLM variance cannot corrupt calculations.'
        },
        {
          lead: 'Multi-LLM failover & tracing:',
          text: 'LiteLLM routing across 4 providers (Gemini, Claude, GPT) verified by 22 pytest suites, with Arize AX + OpenTelemetry tracing and Cloud Build CI deployments.'
        }
      ],
      ctaPrimary: {
        label: 'View on GitHub',
        href: 'https://github.com/hoyeehong/yh-utility-app',
        external: true
      },
      ctaSecondary: { label: 'Discuss architecture', href: '/contact', external: false }
    }
  };

  /* ========================================================================
     Toast Helper
     ======================================================================== */

  function showToast(message) {
    var toast = document.getElementById('toast-notice');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(function () {
      toast.classList.remove('show');
    }, 2800);
  }

  function copyToClipboard(text, successMessage) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        function () {
          showToast(successMessage);
        },
        function () {
          fallbackCopy(text, successMessage);
        }
      );
    } else {
      fallbackCopy(text, successMessage);
    }
  }

  function fallbackCopy(text, successMessage) {
    var temp = document.createElement('textarea');
    temp.value = text;
    temp.setAttribute('readonly', '');
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand('copy');
      showToast(successMessage);
    } catch (e) {
      showToast('Unable to copy automatically — please copy manually.');
    }
    document.body.removeChild(temp);
  }

  /* ========================================================================
     Theme Toggle (Light-First Default)
     ======================================================================== */

  function initThemeToggle() {
    var btn = document.getElementById('theme-toggle-btn');
    if (!btn) return;

    var moonIcon = btn.querySelector('.icon-moon');
    var sunIcon = btn.querySelector('.icon-sun');

    function syncIcons(isDark) {
      if (moonIcon) moonIcon.style.display = isDark ? 'none' : 'block';
      if (sunIcon) sunIcon.style.display = isDark ? 'block' : 'none';
      btn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    }

    var currentIsDark = document.documentElement.getAttribute('data-theme') === 'dark';
    syncIcons(currentIsDark);

    btn.addEventListener('click', function () {
      var isNowDark = document.documentElement.getAttribute('data-theme') !== 'dark';
      if (isNowDark) {
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
      try {
        localStorage.setItem(THEME_STORAGE_KEY, isNowDark ? 'dark' : 'light');
      } catch (e) {}
      syncIcons(isNowDark);
    });
  }

  /* ========================================================================
     Mobile Navigation Drawer
     ======================================================================== */

  function initMobileNav() {
    var menuBtn = document.getElementById('mobile-menu-btn');
    var navPanel = document.getElementById('mobile-nav-panel');
    if (!menuBtn || !navPanel) return;

    function closeMenu() {
      navPanel.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }

    menuBtn.addEventListener('click', function () {
      var isOpen = navPanel.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    navPanel.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && navPanel.classList.contains('open')) {
        closeMenu();
        menuBtn.focus();
      }
    });
  }

  /* ========================================================================
     Homepage 3-Control Filter Bar
     ======================================================================== */

  function initHomeFilters() {
    var statusSelect = document.getElementById('filter-status');
    var topicSelect = document.getElementById('filter-topic');
    var searchInput = document.getElementById('filter-search');
    var groupsContainer = document.getElementById('entries-groups');
    var totalCountEl = document.getElementById('total-entries-count');
    var emptyState = document.getElementById('empty-state');
    var resetBtn = document.getElementById('reset-filters-btn');

    if (!statusSelect || !topicSelect || !searchInput || !groupsContainer) return;

    var groups = Array.prototype.slice.call(groupsContainer.querySelectorAll('[data-group]'));

    function applyFilters() {
      var statusVal = statusSelect.value;
      var topicVal = topicSelect.value;
      var query = searchInput.value.trim().toLowerCase();
      var totalVisible = 0;

      groups.forEach(function (groupEl) {
        var groupType = groupEl.getAttribute('data-group');
        var cards = Array.prototype.slice.call(groupEl.querySelectorAll('[data-entry-card]'));
        var groupVisible = 0;

        cards.forEach(function (card) {
          var cardStatus = card.getAttribute('data-status') || '';
          var cardTopic = card.getAttribute('data-topic') || '';
          var cardSearch = (card.getAttribute('data-search') || '') + ' ' + (card.textContent || '');
          cardSearch = cardSearch.toLowerCase();

          var matchesStatus = statusVal === 'all' || cardStatus === statusVal;
          var matchesTopic = topicVal === 'all' || cardTopic === topicVal;
          var matchesQuery = !query || cardSearch.indexOf(query) !== -1;

          var isMatch = matchesStatus && matchesTopic && matchesQuery;
          card.style.display = isMatch ? '' : 'none';
          if (isMatch) {
            groupVisible += 1;
            totalVisible += 1;
          }
        });

        groupEl.style.display = groupVisible > 0 ? '' : 'none';

        var countBadge = groupEl.querySelector('[data-group-count]');
        if (countBadge) {
          if (groupType === 'live') {
            countBadge.textContent = groupVisible === 1 ? '1 repository' : groupVisible + ' repositories';
          } else {
            countBadge.textContent = groupVisible === 1 ? '1 note' : groupVisible + ' notes';
          }
        }
      });

      if (totalCountEl) {
        totalCountEl.textContent = totalVisible === 1 ? '1 item' : totalVisible + ' items';
      }

      if (emptyState) {
        emptyState.hidden = totalVisible > 0;
      }
    }

    statusSelect.addEventListener('change', applyFilters);
    topicSelect.addEventListener('change', applyFilters);
    searchInput.addEventListener('input', applyFilters);

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        statusSelect.value = 'all';
        topicSelect.value = 'all';
        searchInput.value = '';
        applyFilters();
        searchInput.focus();
      });
    }

    applyFilters();
  }

  /* ========================================================================
     Projects Page Filter Bar
     ======================================================================== */

  function initProjectsFilters() {
    var topicSelect = document.getElementById('project-filter-topic');
    var searchInput = document.getElementById('project-filter-search');
    var grid = document.getElementById('projects-grid');
    var countEl = document.getElementById('projects-count');
    var emptyState = document.getElementById('projects-empty-state');
    var resetBtn = document.getElementById('reset-projects-btn');

    if (!topicSelect || !searchInput || !grid) return;

    var cards = Array.prototype.slice.call(grid.querySelectorAll('[data-project-card]'));

    function applyProjectFilters() {
      var topicVal = topicSelect.value;
      var query = searchInput.value.trim().toLowerCase();
      var visible = 0;

      cards.forEach(function (card) {
        var cardTopic = card.getAttribute('data-topic') || '';
        var cardSearch = ((card.getAttribute('data-search') || '') + ' ' + (card.textContent || '')).toLowerCase();

        var isMatch = (topicVal === 'all' || cardTopic === topicVal) && (!query || cardSearch.indexOf(query) !== -1);
        card.style.display = isMatch ? '' : 'none';
        if (isMatch) visible += 1;
      });

      if (countEl) {
        countEl.textContent = visible === 1 ? '1 repository' : visible + ' repositories';
      }
      if (emptyState) {
        emptyState.hidden = visible > 0;
      }
    }

    topicSelect.addEventListener('change', applyProjectFilters);
    searchInput.addEventListener('input', applyProjectFilters);

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        topicSelect.value = 'all';
        searchInput.value = '';
        applyProjectFilters();
        searchInput.focus();
      });
    }

    applyProjectFilters();
  }

  /* ========================================================================
     Reader Modal (Notes & Live Project Architectures)
     ======================================================================== */

  function initReaderModal() {
    var modal = document.getElementById('reader-modal');
    var closeBtn = document.getElementById('modal-close-btn');
    var metaEl = document.getElementById('modal-meta');
    var titleEl = document.getElementById('modal-title');
    var bodyEl = document.getElementById('modal-body');

    if (!modal || !metaEl || !titleEl || !bodyEl) return;

    function openModal(id, triggerEl) {
      var data = READER_ENTRIES[id];
      if (!data) return;

      lastFocusedElement = triggerEl || document.activeElement;

      // Render metadata line cleanly without pills
      metaEl.textContent = '';
      data.meta.forEach(function (item, idx) {
        var span = document.createElement('span');
        if (idx === 0) span.className = 'entry-meta-accent';
        span.textContent = item;
        metaEl.appendChild(span);

        if (idx < data.meta.length - 1) {
          var sep = document.createElement('span');
          sep.className = 'meta-sep';
          sep.setAttribute('aria-hidden', 'true');
          sep.textContent = '·';
          metaEl.appendChild(sep);
        }
      });

      titleEl.textContent = data.title;

      // Render body using safe DOM nodes
      bodyEl.textContent = '';

      var summaryP = document.createElement('p');
      summaryP.textContent = data.summary;
      bodyEl.appendChild(summaryP);

      var listWrap = document.createElement('div');
      var heading = document.createElement('h3');
      heading.textContent = data.sectionHeading;
      listWrap.appendChild(heading);

      var ul = document.createElement('ul');
      data.bullets.forEach(function (bullet) {
        var li = document.createElement('li');
        var strong = document.createElement('strong');
        strong.textContent = bullet.lead + ' ';
        li.appendChild(strong);
        li.appendChild(document.createTextNode(bullet.text));
        ul.appendChild(li);
      });
      listWrap.appendChild(ul);
      bodyEl.appendChild(listWrap);

      var actions = document.createElement('div');
      actions.className = 'modal-actions';

      if (data.ctaPrimary) {
        var primaryLink = document.createElement('a');
        primaryLink.className = 'btn btn-solid btn-sm';
        primaryLink.href = data.ctaPrimary.href;
        primaryLink.textContent = data.ctaPrimary.label + (data.ctaPrimary.external ? ' ↗' : '');
        if (data.ctaPrimary.external) {
          primaryLink.target = '_blank';
          primaryLink.rel = 'noopener noreferrer';
        }
        actions.appendChild(primaryLink);
      }

      if (data.ctaSecondary) {
        var secondaryLink = document.createElement('a');
        secondaryLink.className = 'btn btn-subtle btn-sm';
        secondaryLink.href = data.ctaSecondary.href;
        secondaryLink.textContent = data.ctaSecondary.label + (data.ctaSecondary.external ? ' ↗' : '');
        if (data.ctaSecondary.external) {
          secondaryLink.target = '_blank';
          secondaryLink.rel = 'noopener noreferrer';
        }
        actions.appendChild(secondaryLink);
      }

      bodyEl.appendChild(actions);

      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';

      if (closeBtn) {
        closeBtn.focus();
      }
    }

    function closeModal() {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
      }
    }

    document.querySelectorAll('[data-modal-id]').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var modalId = trigger.getAttribute('data-modal-id');
        if (modalId) openModal(modalId, trigger);
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closeModal);
    }

    modal.addEventListener('click', function (event) {
      if (event.target === modal) {
        closeModal();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
      }
    });
  }

  /* ========================================================================
     Contact Form & Copy Email
     ======================================================================== */

  function initContactPage() {
    var copyBtn = document.getElementById('copy-email-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        copyToClipboard(EMAIL_ADDRESS, 'Copied ' + EMAIL_ADDRESS);
      });
    }

    var form = document.getElementById('contact-form');
    var feedback = document.getElementById('contact-feedback');
    if (!form || !feedback) return;

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var nameInput = document.getElementById('contact-name');
      var emailInput = document.getElementById('contact-email');
      var messageInput = document.getElementById('contact-message');

      var name = nameInput ? nameInput.value.trim() : '';
      var email = emailInput ? emailInput.value.trim() : '';
      var message = messageInput ? messageInput.value.trim() : '';

      feedback.textContent = '';

      if (!name || !email || !message) {
        feedback.textContent = 'Please complete your name, email address, and message before sending.';
        feedback.classList.add('visible');
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        feedback.textContent = 'Please enter a valid email address so I can reply to you.';
        feedback.classList.add('visible');
        if (emailInput) emailInput.focus();
        return;
      }

      var subject = 'Note from ' + name + ' via yeehongho portfolio';
      var bodyText = 'Hi Yeehong,\n\n' + message + '\n\n— ' + name + ' (' + email + ')';
      var mailtoHref =
        'mailto:' +
        EMAIL_ADDRESS +
        '?subject=' +
        encodeURIComponent(subject) +
        '&body=' +
        encodeURIComponent(bodyText);

      var noteP = document.createElement('p');
      noteP.style.marginBottom = '12px';
      noteP.textContent =
        'Thanks, ' +
        name +
        '. Since this is a static portfolio, click below to open your email draft directly or copy the formatted message.';
      feedback.appendChild(noteP);

      var actionsRow = document.createElement('div');
      actionsRow.style.display = 'flex';
      actionsRow.style.flexWrap = 'wrap';
      actionsRow.style.gap = '10px';

      var mailLink = document.createElement('a');
      mailLink.className = 'btn btn-solid btn-sm';
      mailLink.href = mailtoHref;
      mailLink.textContent = 'Open Email Draft';
      actionsRow.appendChild(mailLink);

      var copyMsgBtn = document.createElement('button');
      copyMsgBtn.type = 'button';
      copyMsgBtn.className = 'btn btn-subtle btn-sm';
      copyMsgBtn.textContent = 'Copy Message';
      copyMsgBtn.addEventListener('click', function () {
        copyToClipboard('To: ' + EMAIL_ADDRESS + '\nSubject: ' + subject + '\n\n' + bodyText, 'Message copied to clipboard');
      });
      actionsRow.appendChild(copyMsgBtn);

      feedback.appendChild(actionsRow);
      feedback.classList.add('visible');
      showToast('Draft ready — choose Open Email Draft or Copy Message.');
    });
  }

  /* ========================================================================
     Bootstrap
     ======================================================================== */

  document.addEventListener('DOMContentLoaded', function () {
    initThemeToggle();
    initMobileNav();
    initHomeFilters();
    initProjectsFilters();
    initReaderModal();
    initContactPage();
  });
})();
