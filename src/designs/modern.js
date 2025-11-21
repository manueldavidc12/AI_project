export function modernDesign(content) {
  return `
    <div class="modern-landing">
      <!-- Hero Section -->
      <section class="hero">
        <div class="container">
          <div class="hero-content animate-on-scroll">
            <h1 class="hero-headline">
              ${content.hero.headline}<br>
              <span class="accent">${content.hero.headlineAccent}</span>
            </h1>
            <p class="hero-subheadline">${content.hero.subheadline}</p>
            <div class="hero-body">
              ${content.hero.body.map(p => `<p>${p}</p>`).join('')}
            </div>
            <div class="cta-group">
              <button class="btn btn-primary" data-cta="primary">${content.hero.ctaPrimary} →</button>
              <a href="#process" class="btn btn-secondary">${content.hero.ctaSecondary} ↓</a>
            </div>
          </div>
        </div>
      </section>

      <!-- Problem Section -->
      <section class="problem">
        <div class="container-narrow">
          <div class="animate-on-scroll">
            <h2 class="section-headline">
              ${content.problem.headline}<br>
              <span class="accent">${content.problem.headlineAccent}</span>
            </h2>
            ${content.problem.body.map(p => `<p>${p}</p>`).join('')}
            <ul class="problem-points">
              ${content.problem.points.map(point => `<li>${point}</li>`).join('')}
            </ul>
            ${content.problem.conclusion.map(p => `<p>${p}</p>`).join('')}
          </div>

          <div class="solution-box animate-on-scroll">
            <h3>${content.problem.solutionHeadline}</h3>
            ${content.problem.solution.map(p => `<p>${p}</p>`).join('')}
          </div>
        </div>
      </section>

      <!-- Approach Section -->
      <section class="approach" id="process">
        <div class="container">
          <div class="animate-on-scroll">
            <h2 class="section-headline">${content.approach.headline}</h2>
            <p class="section-intro">${content.approach.intro}</p>
          </div>

          <div class="phases">
            ${content.approach.phases.map(phase => `
              <div class="phase-card animate-on-scroll">
                <div class="phase-header">
                  <span class="phase-number">Phase ${phase.number}</span>
                  <h3 class="phase-title">${phase.title}</h3>
                  <span class="phase-duration">${phase.duration}</span>
                </div>

                <div class="phase-content">
                  <h4>What happens:</h4>
                  ${phase.whatHappens.map(p => `<p>${p}</p>`).join('')}

                  <h4>What you get:</h4>
                  <ul class="deliverables-list">
                    ${phase.deliverables.map(item => `<li>${item}</li>`).join('')}
                  </ul>

                  <div class="phase-meta">
                    <div class="meta-item">
                      <span class="meta-label">Investment:</span>
                      <span class="meta-value">${phase.investment}</span>
                    </div>
                    <div class="meta-item">
                      <span class="meta-label">Timeline:</span>
                      <span class="meta-value">${phase.timeline}</span>
                    </div>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- Deliverables Section -->
      <section class="deliverables">
        <div class="container-narrow">
          <div class="animate-on-scroll">
            <h2 class="section-headline">${content.deliverables.headline}</h2>
          </div>

          <div class="deliverables-grid">
            ${content.deliverables.items.map(item => `
              <div class="deliverable-item animate-on-scroll">
                <div class="checkmark">✓</div>
                <div class="deliverable-content">
                  <h4>${item.title}</h4>
                  <p>${item.description}</p>
                </div>
              </div>
            `).join('')}
          </div>

          <p class="deliverables-footer animate-on-scroll">${content.deliverables.footer}</p>
        </div>
      </section>

      <!-- Results Section -->
      <section class="results">
        <div class="container">
          <div class="animate-on-scroll">
            <h2 class="section-headline">${content.results.headline}</h2>
            <p class="section-intro">${content.results.intro}</p>
          </div>

          <div class="case-studies">
            ${content.results.cases.map(study => `
              <div class="case-study animate-on-scroll">
                <div class="case-header">
                  <h3>${study.company}</h3>
                  <span class="revenue">${study.revenue}</span>
                </div>

                <div class="case-content">
                  <div class="case-section">
                    <h4>What they thought:</h4>
                    <p class="thought">"${study.thought}"</p>
                  </div>

                  <div class="case-section">
                    <h4>What we found:</h4>
                    <ul>
                      ${study.found.map(item => `<li>${item}</li>`).join('')}
                    </ul>
                  </div>

                  <div class="case-section">
                    <h4>The roadmap:</h4>
                    <ul>
                      ${study.roadmap.map(item => `<li>${item}</li>`).join('')}
                    </ul>
                  </div>

                  <div class="case-outcome">
                    <h4>What happened:</h4>
                    <p>${study.outcome}</p>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>

          <p class="results-pattern animate-on-scroll">${content.results.pattern}</p>
        </div>
      </section>

      <!-- Fit Section -->
      <section class="fit">
        <div class="container">
          <div class="animate-on-scroll">
            <h2 class="section-headline">${content.fit.headline}</h2>
          </div>

          <div class="fit-grid">
            <div class="fit-card good-fit animate-on-scroll">
              <h3>${content.fit.goodFit.title}</h3>
              <ul>
                ${content.fit.goodFit.points.map(point => `<li>✓ ${point}</li>`).join('')}
              </ul>
              <p class="fit-cta">${content.fit.goodFit.cta}</p>
            </div>

            <div class="fit-card bad-fit animate-on-scroll">
              <h3>${content.fit.badFit.title}</h3>
              <ul>
                ${content.fit.badFit.points.map(point => `<li>✗ ${point}</li>`).join('')}
              </ul>
              <p class="fit-cta">${content.fit.badFit.cta}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Comparison Section -->
      <section class="comparison">
        <div class="container">
          <div class="animate-on-scroll">
            <h2 class="section-headline">${content.comparison.headline}</h2>
            <p class="section-intro">${content.comparison.intro}</p>
          </div>

          <div class="comparison-grid">
            ${content.comparison.options.map((option, index) => `
              <div class="comparison-card ${index === 2 ? 'highlighted' : ''} animate-on-scroll">
                <h3>${option.title}</h3>

                <div class="comparison-row">
                  <span class="label">They deliver:</span>
                  <span class="value">${option.deliver}</span>
                </div>

                ${option.alsoDeliver ? `
                  <div class="comparison-row">
                    <span class="label">They also deliver:</span>
                    <span class="value">${option.alsoDeliver}</span>
                  </div>
                ` : `
                  <div class="comparison-row negative">
                    <span class="label">They don't deliver:</span>
                    <span class="value">${option.dontDeliver}</span>
                  </div>
                `}

                ${option.gap ? `
                  <div class="comparison-row">
                    <span class="label">The gap:</span>
                    <span class="value">${option.gap}</span>
                  </div>
                ` : ''}

                ${option.difference ? `
                  <div class="comparison-row highlight">
                    <span class="label">The difference:</span>
                    <span class="value">${option.difference}</span>
                  </div>
                ` : ''}

                <div class="comparison-meta">
                  <div><strong>Cost:</strong> ${option.cost}</div>
                  <div><strong>Timeline:</strong> ${option.timeline}</div>
                  ${option.risk ? `<div><strong>Risk:</strong> ${option.risk}</div>` : ''}
                  ${option.outcome ? `<div><strong>Outcome:</strong> ${option.outcome}</div>` : ''}
                </div>
              </div>
            `).join('')}
          </div>

          <p class="comparison-footer animate-on-scroll">${content.comparison.footer}</p>
        </div>
      </section>

      <!-- FAQ Section -->
      <section class="faq">
        <div class="container-narrow">
          <div class="animate-on-scroll">
            <h2 class="section-headline">${content.faq.headline}</h2>
          </div>

          <div class="faq-list">
            ${content.faq.questions.map(item => `
              <div class="faq-item animate-on-scroll">
                <h3 class="faq-question">${item.q}</h3>
                <div class="faq-answer">${item.a.split('\n\n').map(p => `<p>${p}</p>`).join('')}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- Final CTA Section -->
      <section class="final-cta">
        <div class="container-narrow">
          <div class="cta-box animate-on-scroll">
            <h2>${content.finalCta.headline}</h2>
            ${content.finalCta.body.split('\n\n').map(p => `<p>${p}</p>`).join('')}
            <div class="cta-group">
              <button class="btn btn-primary" data-cta="final">${content.finalCta.ctaPrimary} →</button>
              <p class="cta-secondary">${content.finalCta.ctaSecondary}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Footer -->
      <footer class="footer">
        <div class="container">
          <p>${content.footer.worksWith}</p>
          <p>${content.footer.findings}</p>
        </div>
      </footer>
    </div>

    <style>
      /* Modern Design Styles */
      .design-modern {
        --primary: var(--modern-primary);
        --secondary: var(--modern-secondary);
        --accent: var(--modern-accent);
        --bg: var(--modern-bg);
        --surface: var(--modern-surface);
        --border: var(--modern-border);
      }

      .modern-landing {
        background: var(--bg);
        color: var(--primary);
      }

      /* Hero Section */
      .hero {
        padding: var(--space-3xl) 0;
        min-height: 90vh;
        display: flex;
        align-items: center;
        background: linear-gradient(180deg, var(--surface) 0%, var(--bg) 100%);
      }

      .hero-content {
        max-width: 900px;
      }

      .hero-headline {
        font-size: clamp(2.5rem, 6vw, 4.5rem);
        font-weight: 800;
        line-height: 1.1;
        margin-bottom: var(--space-lg);
      }

      .hero-headline .accent {
        color: var(--accent);
      }

      .hero-subheadline {
        font-size: clamp(1.125rem, 2vw, 1.5rem);
        color: var(--secondary);
        font-weight: 500;
        margin-bottom: var(--space-xl);
        line-height: 1.5;
      }

      .hero-body {
        font-size: 1.125rem;
        line-height: 1.7;
        margin-bottom: var(--space-xl);
      }

      .hero-body p {
        margin-bottom: var(--space-md);
      }

      .cta-group {
        display: flex;
        gap: var(--space-md);
        flex-wrap: wrap;
        align-items: center;
      }

      .btn {
        padding: 1rem 2rem;
        border-radius: var(--radius-md);
        font-size: 1.125rem;
        font-weight: 600;
        transition: all var(--transition-base);
        display: inline-block;
      }

      .btn-primary {
        background: var(--accent);
        color: white;
      }

      .btn-primary:hover {
        background: #1d4ed8;
        transform: translateY(-2px);
        box-shadow: var(--shadow-lg);
      }

      .btn-secondary {
        color: var(--secondary);
        border: 2px solid var(--border);
        background: white;
      }

      .btn-secondary:hover {
        border-color: var(--accent);
        color: var(--accent);
      }

      /* Problem Section */
      .problem {
        background: var(--surface);
      }

      .section-headline {
        text-align: center;
        margin-bottom: var(--space-xl);
      }

      .section-headline .accent {
        color: var(--accent);
      }

      .section-intro {
        text-align: center;
        font-size: 1.25rem;
        color: var(--secondary);
        margin-bottom: var(--space-xl);
      }

      .problem-points {
        list-style: none;
        margin: var(--space-xl) 0;
        padding-left: 0;
      }

      .problem-points li {
        padding: var(--space-sm) 0 var(--space-sm) var(--space-xl);
        position: relative;
        font-size: 1.125rem;
      }

      .problem-points li::before {
        content: "→";
        position: absolute;
        left: 0;
        color: var(--accent);
        font-weight: bold;
      }

      .solution-box {
        background: white;
        padding: var(--space-xl);
        border-radius: var(--radius-lg);
        border: 2px solid var(--border);
        margin-top: var(--space-xl);
      }

      .solution-box h3 {
        text-align: center;
        color: var(--accent);
        margin-bottom: var(--space-md);
      }

      /* Approach Section */
      .phases {
        display: grid;
        gap: var(--space-xl);
        margin-top: var(--space-2xl);
      }

      .phase-card {
        background: white;
        border: 2px solid var(--border);
        border-radius: var(--radius-lg);
        padding: var(--space-xl);
        transition: all var(--transition-base);
      }

      .phase-card:hover {
        border-color: var(--accent);
        box-shadow: var(--shadow-lg);
      }

      .phase-header {
        display: flex;
        align-items: center;
        gap: var(--space-md);
        margin-bottom: var(--space-lg);
        padding-bottom: var(--space-lg);
        border-bottom: 2px solid var(--border);
      }

      .phase-number {
        background: var(--accent);
        color: white;
        padding: 0.5rem 1rem;
        border-radius: var(--radius-md);
        font-weight: 700;
        font-size: 0.875rem;
      }

      .phase-title {
        flex: 1;
        margin: 0;
      }

      .phase-duration {
        color: var(--secondary);
        font-size: 0.875rem;
        font-weight: 500;
      }

      .phase-content h4 {
        font-size: 1rem;
        margin-top: var(--space-lg);
        margin-bottom: var(--space-sm);
        color: var(--secondary);
      }

      .deliverables-list {
        list-style: none;
        padding-left: 0;
      }

      .deliverables-list li {
        padding: var(--space-xs) 0 var(--space-xs) var(--space-lg);
        position: relative;
      }

      .deliverables-list li::before {
        content: "→";
        position: absolute;
        left: 0;
        color: var(--accent);
      }

      .phase-meta {
        display: flex;
        gap: var(--space-xl);
        margin-top: var(--space-lg);
        padding-top: var(--space-lg);
        border-top: 2px solid var(--surface);
      }

      .meta-label {
        color: var(--secondary);
        font-size: 0.875rem;
      }

      .meta-value {
        font-weight: 700;
        color: var(--accent);
      }

      /* Deliverables Section */
      .deliverables {
        background: var(--surface);
      }

      .deliverables-grid {
        display: grid;
        gap: var(--space-md);
        margin: var(--space-2xl) 0;
      }

      .deliverable-item {
        display: flex;
        gap: var(--space-md);
        padding: var(--space-md);
        background: white;
        border-radius: var(--radius-md);
        border: 1px solid var(--border);
      }

      .checkmark {
        flex-shrink: 0;
        width: 28px;
        height: 28px;
        background: var(--accent);
        color: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
      }

      .deliverable-content h4 {
        font-size: 1rem;
        margin-bottom: var(--space-xs);
      }

      .deliverable-content p {
        font-size: 0.875rem;
        color: var(--secondary);
        margin: 0;
      }

      .deliverables-footer {
        text-align: center;
        font-size: 1.125rem;
        font-weight: 600;
        padding: var(--space-lg);
        background: white;
        border-radius: var(--radius-md);
        border: 2px solid var(--accent);
      }

      /* Results Section */
      .case-studies {
        display: grid;
        gap: var(--space-xl);
        margin: var(--space-2xl) 0;
      }

      .case-study {
        background: white;
        border: 2px solid var(--border);
        border-radius: var(--radius-lg);
        padding: var(--space-xl);
      }

      .case-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: var(--space-lg);
        padding-bottom: var(--space-lg);
        border-bottom: 2px solid var(--border);
      }

      .case-header h3 {
        margin: 0;
      }

      .revenue {
        background: var(--surface);
        padding: var(--space-xs) var(--space-md);
        border-radius: var(--radius-sm);
        font-size: 0.875rem;
        font-weight: 600;
        color: var(--secondary);
      }

      .case-section {
        margin-bottom: var(--space-lg);
      }

      .case-section h4 {
        font-size: 0.875rem;
        color: var(--secondary);
        margin-bottom: var(--space-sm);
      }

      .thought {
        font-style: italic;
        color: var(--secondary);
      }

      .case-outcome {
        padding: var(--space-md);
        background: var(--surface);
        border-radius: var(--radius-md);
        border-left: 4px solid var(--accent);
      }

      .case-outcome h4 {
        font-size: 0.875rem;
        color: var(--accent);
        margin-bottom: var(--space-sm);
      }

      .results-pattern {
        text-align: center;
        font-size: 1.125rem;
        font-weight: 600;
        padding: var(--space-lg);
        background: var(--surface);
        border-radius: var(--radius-md);
      }

      /* Fit Section */
      .fit {
        background: var(--surface);
      }

      .fit-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: var(--space-xl);
        margin-top: var(--space-2xl);
      }

      .fit-card {
        background: white;
        border: 2px solid var(--border);
        border-radius: var(--radius-lg);
        padding: var(--space-xl);
      }

      .fit-card h3 {
        margin-bottom: var(--space-lg);
        padding-bottom: var(--space-md);
        border-bottom: 2px solid var(--border);
      }

      .fit-card ul {
        list-style: none;
        padding-left: 0;
        margin-bottom: var(--space-lg);
      }

      .fit-card li {
        padding: var(--space-sm) 0;
        font-size: 1rem;
      }

      .good-fit {
        border-color: #10b981;
      }

      .good-fit h3 {
        color: #10b981;
      }

      .bad-fit {
        border-color: #ef4444;
      }

      .bad-fit h3 {
        color: #ef4444;
      }

      .fit-cta {
        font-size: 0.875rem;
        font-weight: 600;
        color: var(--secondary);
        padding: var(--space-md);
        background: var(--surface);
        border-radius: var(--radius-sm);
      }

      /* Comparison Section */
      .comparison-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: var(--space-xl);
        margin: var(--space-2xl) 0;
      }

      .comparison-card {
        background: white;
        border: 2px solid var(--border);
        border-radius: var(--radius-lg);
        padding: var(--space-xl);
      }

      .comparison-card.highlighted {
        border-color: var(--accent);
        border-width: 3px;
        box-shadow: var(--shadow-lg);
      }

      .comparison-card h3 {
        margin-bottom: var(--space-lg);
        padding-bottom: var(--space-md);
        border-bottom: 2px solid var(--border);
      }

      .comparison-row {
        margin-bottom: var(--space-md);
        padding-bottom: var(--space-md);
        border-bottom: 1px solid var(--surface);
      }

      .comparison-row .label {
        display: block;
        font-size: 0.75rem;
        font-weight: 600;
        color: var(--secondary);
        text-transform: uppercase;
        letter-spacing: 0.05em;
        margin-bottom: var(--space-xs);
      }

      .comparison-row .value {
        display: block;
        font-size: 1rem;
      }

      .comparison-row.negative .value {
        color: #ef4444;
      }

      .comparison-row.highlight {
        background: var(--surface);
        padding: var(--space-sm);
        border-radius: var(--radius-sm);
      }

      .comparison-meta {
        font-size: 0.875rem;
        padding-top: var(--space-md);
      }

      .comparison-meta div {
        padding: var(--space-xs) 0;
      }

      .comparison-footer {
        text-align: center;
        font-size: 1rem;
        color: var(--secondary);
      }

      /* FAQ Section */
      .faq {
        background: var(--surface);
      }

      .faq-list {
        margin-top: var(--space-2xl);
      }

      .faq-item {
        background: white;
        border: 2px solid var(--border);
        border-radius: var(--radius-lg);
        padding: var(--space-xl);
        margin-bottom: var(--space-lg);
      }

      .faq-question {
        color: var(--accent);
        margin-bottom: var(--space-md);
        font-size: 1.25rem;
      }

      .faq-answer {
        color: var(--secondary);
        line-height: 1.7;
      }

      .faq-answer p {
        margin-bottom: var(--space-md);
      }

      .faq-answer p:last-child {
        margin-bottom: 0;
      }

      /* Final CTA */
      .final-cta {
        padding: var(--space-3xl) 0;
      }

      .cta-box {
        background: linear-gradient(135deg, var(--accent) 0%, #1d4ed8 100%);
        color: white;
        padding: var(--space-3xl);
        border-radius: var(--radius-xl);
        text-align: center;
      }

      .cta-box h2 {
        color: white;
        margin-bottom: var(--space-lg);
      }

      .cta-box p {
        font-size: 1.125rem;
        opacity: 0.95;
      }

      .cta-box .btn-primary {
        background: white;
        color: var(--accent);
      }

      .cta-box .btn-primary:hover {
        background: var(--surface);
      }

      .cta-secondary {
        margin-top: var(--space-md);
        opacity: 0.9;
        font-size: 1rem;
      }

      /* Footer */
      .footer {
        background: var(--primary);
        color: white;
        padding: var(--space-xl) 0;
        text-align: center;
      }

      .footer p {
        margin-bottom: var(--space-sm);
        opacity: 0.8;
      }

      /* Responsive */
      @media (max-width: 768px) {
        .hero {
          min-height: auto;
          padding: var(--space-2xl) 0;
        }

        .comparison-grid,
        .fit-grid {
          grid-template-columns: 1fr;
        }

        .phase-header {
          flex-wrap: wrap;
        }

        .phase-meta {
          flex-direction: column;
          gap: var(--space-sm);
        }
      }
    </style>
  `;
}
