export function boldDesign(content) {
  return `
    <div class="bold-landing">
      <!-- Hero Section -->
      <section class="hero-bold">
        <div class="container">
          <div class="hero-content-bold animate-on-scroll">
            <div class="badge">⚡ Stop wasting money</div>
            <h1 class="hero-headline-bold">
              ${content.hero.headline}<br>
              <span class="accent-bold">${content.hero.headlineAccent}</span>
            </h1>
            <p class="hero-subheadline-bold">${content.hero.subheadline}</p>
            <div class="hero-body-bold">
              ${content.hero.body.map(p => `<p>${p}</p>`).join('')}
            </div>
            <div class="cta-group-bold">
              <button class="btn-bold btn-primary-bold" data-cta="primary">
                ${content.hero.ctaPrimary}
                <span class="arrow">→</span>
              </button>
              <a href="#process" class="btn-bold btn-ghost-bold">${content.hero.ctaSecondary}</a>
            </div>
          </div>
        </div>
        <div class="hero-bg-pattern"></div>
      </section>

      <!-- Problem Section -->
      <section class="problem-bold">
        <div class="container-narrow">
          <div class="animate-on-scroll">
            <div class="section-tag">THE PROBLEM</div>
            <h2 class="section-headline-bold">
              ${content.problem.headline}<br>
              <span class="accent-bold">${content.problem.headlineAccent}</span>
            </h2>
            ${content.problem.body.map(p => `<p class="lead-text">${p}</p>`).join('')}

            <div class="problem-box">
              ${content.problem.points.map(point => `
                <div class="problem-point">
                  <span class="icon">×</span>
                  <span>${point}</span>
                </div>
              `).join('')}
            </div>

            ${content.problem.conclusion.map(p => `<p class="lead-text">${p}</p>`).join('')}
          </div>

          <div class="solution-box-bold animate-on-scroll">
            <div class="section-tag accent">THE SOLUTION</div>
            <h3 class="solution-headline">${content.problem.solutionHeadline}</h3>
            ${content.problem.solution.map(p => `<p>${p}</p>`).join('')}
          </div>
        </div>
      </section>

      <!-- Approach Section -->
      <section class="approach-bold" id="process">
        <div class="container">
          <div class="animate-on-scroll">
            <div class="section-tag">THE PROCESS</div>
            <h2 class="section-headline-bold">${content.approach.headline}</h2>
            <p class="section-intro-bold">${content.approach.intro}</p>
          </div>

          <div class="phases-bold">
            ${content.approach.phases.map((phase, index) => `
              <div class="phase-card-bold animate-on-scroll" style="--delay: ${index * 0.1}s">
                <div class="phase-number-large">${phase.number}</div>

                <div class="phase-header-bold">
                  <h3 class="phase-title-bold">${phase.title}</h3>
                  <span class="phase-duration-bold">${phase.duration}</span>
                </div>

                <div class="phase-content-bold">
                  <div class="phase-block">
                    <h4 class="block-title">→ What happens</h4>
                    ${phase.whatHappens.map(p => `<p>${p}</p>`).join('')}
                  </div>

                  <div class="phase-block">
                    <h4 class="block-title">→ What you get</h4>
                    <div class="deliverables-list-bold">
                      ${phase.deliverables.map(item => `
                        <div class="deliverable-pill">${item}</div>
                      `).join('')}
                    </div>
                  </div>

                  <div class="phase-pricing">
                    <div class="price-item">
                      <span class="price-label">Investment</span>
                      <span class="price-value">${phase.investment}</span>
                    </div>
                    <div class="price-item">
                      <span class="price-label">Timeline</span>
                      <span class="price-value">${phase.timeline}</span>
                    </div>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- Deliverables Section -->
      <section class="deliverables-bold">
        <div class="container-narrow">
          <div class="animate-on-scroll">
            <div class="section-tag">WHAT YOU GET</div>
            <h2 class="section-headline-bold">${content.deliverables.headline}</h2>
          </div>

          <div class="deliverables-grid-bold">
            ${content.deliverables.items.map((item, index) => `
              <div class="deliverable-item-bold animate-on-scroll" style="--delay: ${(index % 3) * 0.05}s">
                <div class="item-number">${(index + 1).toString().padStart(2, '0')}</div>
                <div class="item-content">
                  <h4>${item.title}</h4>
                  <p>${item.description}</p>
                </div>
              </div>
            `).join('')}
          </div>

          <div class="ownership-banner animate-on-scroll">
            <h3>100% Ownership</h3>
            <p>${content.deliverables.footer}</p>
          </div>
        </div>
      </section>

      <!-- Results Section -->
      <section class="results-bold">
        <div class="container">
          <div class="animate-on-scroll">
            <div class="section-tag">PROOF</div>
            <h2 class="section-headline-bold">${content.results.headline}</h2>
            <p class="section-intro-bold">${content.results.intro}</p>
          </div>

          <div class="case-studies-bold">
            ${content.results.cases.map((study, index) => `
              <div class="case-study-bold animate-on-scroll" style="--delay: ${index * 0.1}s">
                <div class="case-header-bold">
                  <div>
                    <h3>${study.company}</h3>
                    <span class="revenue-badge">${study.revenue}</span>
                  </div>
                </div>

                <div class="case-grid">
                  <div class="case-block thought-block">
                    <div class="block-label">❌ What they thought</div>
                    <p class="quote">"${study.thought}"</p>
                  </div>

                  <div class="case-block found-block">
                    <div class="block-label">🔍 What we found</div>
                    <ul class="findings-list">
                      ${study.found.map(item => `<li>${item}</li>`).join('')}
                    </ul>
                  </div>

                  <div class="case-block roadmap-block">
                    <div class="block-label">🎯 The roadmap</div>
                    <ul class="roadmap-list">
                      ${study.roadmap.map(item => `<li>${item}</li>`).join('')}
                    </ul>
                  </div>
                </div>

                <div class="outcome-block">
                  <div class="outcome-label">✅ What happened</div>
                  <p>${study.outcome}</p>
                </div>
              </div>
            `).join('')}
          </div>

          <div class="pattern-banner animate-on-scroll">
            ${content.results.pattern}
          </div>
        </div>
      </section>

      <!-- Fit Section -->
      <section class="fit-bold">
        <div class="container">
          <div class="animate-on-scroll">
            <div class="section-tag">WHO THIS IS FOR</div>
            <h2 class="section-headline-bold">${content.fit.headline}</h2>
          </div>

          <div class="fit-grid-bold">
            <div class="fit-card-bold good-fit-bold animate-on-scroll">
              <div class="fit-icon">✓</div>
              <h3>${content.fit.goodFit.title}</h3>
              <div class="fit-points">
                ${content.fit.goodFit.points.map(point => `
                  <div class="fit-point">${point}</div>
                `).join('')}
              </div>
              <div class="fit-cta-bold">${content.fit.goodFit.cta}</div>
            </div>

            <div class="fit-card-bold bad-fit-bold animate-on-scroll">
              <div class="fit-icon">×</div>
              <h3>${content.fit.badFit.title}</h3>
              <div class="fit-points">
                ${content.fit.badFit.points.map(point => `
                  <div class="fit-point">${point}</div>
                `).join('')}
              </div>
              <div class="fit-cta-bold">${content.fit.badFit.cta}</div>
            </div>
          </div>
        </div>
      </section>

      <!-- Comparison Section -->
      <section class="comparison-bold">
        <div class="container">
          <div class="animate-on-scroll">
            <div class="section-tag">YOUR OPTIONS</div>
            <h2 class="section-headline-bold">${content.comparison.headline}</h2>
            <p class="section-intro-bold">${content.comparison.intro}</p>
          </div>

          <div class="comparison-table">
            ${content.comparison.options.map((option, index) => `
              <div class="comparison-option ${index === 2 ? 'recommended' : ''} animate-on-scroll">
                ${index === 2 ? '<div class="recommended-badge">RECOMMENDED</div>' : ''}
                <h3 class="option-title">${option.title}</h3>

                <div class="option-details">
                  <div class="detail-row positive">
                    <span class="detail-icon">✓</span>
                    <span>${option.deliver}</span>
                  </div>

                  ${option.alsoDeliver ? `
                    <div class="detail-row positive">
                      <span class="detail-icon">✓</span>
                      <span>${option.alsoDeliver}</span>
                    </div>
                  ` : `
                    <div class="detail-row negative">
                      <span class="detail-icon">×</span>
                      <span>${option.dontDeliver}</span>
                    </div>
                  `}

                  ${option.gap ? `
                    <div class="detail-row warning">
                      <span class="detail-icon">⚠</span>
                      <span>${option.gap}</span>
                    </div>
                  ` : ''}

                  ${option.difference ? `
                    <div class="detail-row highlight">
                      <span class="detail-icon">★</span>
                      <span>${option.difference}</span>
                    </div>
                  ` : ''}
                </div>

                <div class="option-meta">
                  <div class="meta-row">
                    <span>Cost:</span>
                    <strong>${option.cost}</strong>
                  </div>
                  <div class="meta-row">
                    <span>Timeline:</span>
                    <strong>${option.timeline}</strong>
                  </div>
                  ${option.risk ? `
                    <div class="meta-row risk">
                      <span>Risk:</span>
                      <strong>${option.risk}</strong>
                    </div>
                  ` : ''}
                  ${option.outcome ? `
                    <div class="meta-row outcome">
                      <span>Outcome:</span>
                      <strong>${option.outcome}</strong>
                    </div>
                  ` : ''}
                </div>
              </div>
            `).join('')}
          </div>

          <p class="comparison-note animate-on-scroll">${content.comparison.footer}</p>
        </div>
      </section>

      <!-- FAQ Section -->
      <section class="faq-bold">
        <div class="container-narrow">
          <div class="animate-on-scroll">
            <div class="section-tag">FAQ</div>
            <h2 class="section-headline-bold">${content.faq.headline}</h2>
          </div>

          <div class="faq-accordion">
            ${content.faq.questions.map((item, index) => `
              <div class="faq-item-bold animate-on-scroll" style="--delay: ${index * 0.05}s">
                <div class="faq-q">
                  <span class="q-number">Q${index + 1}</span>
                  <h3>${item.q}</h3>
                </div>
                <div class="faq-a">
                  ${item.a.split('\n\n').map(p => `<p>${p}</p>`).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- Final CTA Section -->
      <section class="final-cta-bold">
        <div class="container-narrow">
          <div class="cta-box-bold animate-on-scroll">
            <div class="cta-icon">📞</div>
            <h2>${content.finalCta.headline}</h2>
            ${content.finalCta.body.split('\n\n').map(p => `<p>${p}</p>`).join('')}
            <button class="btn-bold btn-primary-bold btn-large" data-cta="final">
              ${content.finalCta.ctaPrimary}
              <span class="arrow">→</span>
            </button>
            <p class="cta-secondary-bold">${content.finalCta.ctaSecondary}</p>
          </div>
        </div>
      </section>

      <!-- Footer -->
      <footer class="footer-bold">
        <div class="container">
          <div class="footer-content">
            <p class="footer-works">${content.footer.worksWith}</p>
            <p class="footer-findings">${content.footer.findings}</p>
          </div>
        </div>
      </footer>
    </div>

    <style>
      /* Bold Design Styles */
      .design-bold {
        --primary: var(--bold-primary);
        --secondary: var(--bold-secondary);
        --accent: var(--bold-accent);
        --bg: var(--bold-bg);
        --surface: var(--bold-surface);
        --border: var(--bold-border);
      }

      .bold-landing {
        background: var(--bg);
        color: white;
      }

      /* Hero Section */
      .hero-bold {
        padding: var(--space-3xl) 0;
        min-height: 95vh;
        display: flex;
        align-items: center;
        position: relative;
        overflow: hidden;
      }

      .hero-bg-pattern {
        position: absolute;
        inset: 0;
        background:
          linear-gradient(45deg, var(--primary) 25%, transparent 25%),
          linear-gradient(-45deg, var(--primary) 25%, transparent 25%),
          linear-gradient(45deg, transparent 75%, var(--primary) 75%),
          linear-gradient(-45deg, transparent 75%, var(--primary) 75%);
        background-size: 60px 60px;
        background-position: 0 0, 0 30px, 30px -30px, -30px 0px;
        opacity: 0.03;
      }

      .hero-content-bold {
        max-width: 900px;
        position: relative;
        z-index: 1;
      }

      .badge {
        display: inline-block;
        background: var(--primary);
        color: white;
        padding: 0.5rem 1.25rem;
        border-radius: 50px;
        font-size: 0.875rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        margin-bottom: var(--space-lg);
        border: 2px solid rgba(255, 77, 0, 0.3);
      }

      .hero-headline-bold {
        font-size: clamp(2.5rem, 7vw, 5.5rem);
        font-weight: 900;
        line-height: 0.95;
        margin-bottom: var(--space-lg);
        letter-spacing: -0.02em;
      }

      .accent-bold {
        color: var(--primary);
        text-shadow: 0 0 40px rgba(255, 77, 0, 0.5);
      }

      .hero-subheadline-bold {
        font-size: clamp(1.125rem, 2.5vw, 1.75rem);
        color: rgba(255, 255, 255, 0.8);
        font-weight: 500;
        margin-bottom: var(--space-xl);
        line-height: 1.5;
        border-left: 4px solid var(--primary);
        padding-left: var(--space-lg);
      }

      .hero-body-bold {
        font-size: 1.125rem;
        line-height: 1.8;
        margin-bottom: var(--space-xl);
        color: rgba(255, 255, 255, 0.7);
      }

      .hero-body-bold p {
        margin-bottom: var(--space-md);
      }

      .cta-group-bold {
        display: flex;
        gap: var(--space-md);
        flex-wrap: wrap;
        align-items: center;
      }

      .btn-bold {
        padding: 1.125rem 2.5rem;
        border-radius: 0;
        font-size: 1.125rem;
        font-weight: 700;
        transition: all var(--transition-base);
        display: inline-flex;
        align-items: center;
        gap: 0.75rem;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        position: relative;
        overflow: hidden;
      }

      .btn-primary-bold {
        background: var(--primary);
        color: white;
        border: 2px solid var(--primary);
      }

      .btn-primary-bold::before {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.2), transparent);
        transform: translateX(-100%);
        transition: transform var(--transition-base);
      }

      .btn-primary-bold:hover::before {
        transform: translateX(100%);
      }

      .btn-primary-bold:hover {
        transform: translateY(-3px);
        box-shadow: 0 10px 30px rgba(255, 77, 0, 0.5);
      }

      .btn-ghost-bold {
        color: white;
        border: 2px solid rgba(255, 255, 255, 0.3);
        background: transparent;
      }

      .btn-ghost-bold:hover {
        border-color: var(--primary);
        background: rgba(255, 77, 0, 0.1);
      }

      .btn-large {
        padding: 1.5rem 3rem;
        font-size: 1.25rem;
      }

      .arrow {
        transition: transform var(--transition-base);
      }

      .btn-bold:hover .arrow {
        transform: translateX(5px);
      }

      /* Section Tags */
      .section-tag {
        display: inline-block;
        font-size: 0.75rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.2em;
        color: var(--primary);
        margin-bottom: var(--space-md);
        padding: 0.5rem 1rem;
        background: rgba(255, 77, 0, 0.1);
        border: 1px solid rgba(255, 77, 0, 0.3);
      }

      .section-tag.accent {
        background: var(--primary);
        color: white;
        border-color: var(--primary);
      }

      /* Section Headlines */
      .section-headline-bold {
        font-size: clamp(2rem, 5vw, 3.5rem);
        font-weight: 900;
        text-align: center;
        margin-bottom: var(--space-xl);
        line-height: 1.1;
        letter-spacing: -0.02em;
      }

      .section-intro-bold {
        text-align: center;
        font-size: 1.25rem;
        color: rgba(255, 255, 255, 0.7);
        margin-bottom: var(--space-2xl);
      }

      /* Problem Section */
      .problem-bold {
        background: var(--surface);
      }

      .lead-text {
        font-size: 1.125rem;
        line-height: 1.8;
        color: rgba(255, 255, 255, 0.8);
      }

      .problem-box {
        background: rgba(239, 68, 68, 0.1);
        border: 2px solid rgba(239, 68, 68, 0.3);
        border-radius: var(--radius-md);
        padding: var(--space-lg);
        margin: var(--space-xl) 0;
      }

      .problem-point {
        display: flex;
        align-items: center;
        gap: var(--space-md);
        padding: var(--space-sm) 0;
        font-size: 1.125rem;
        color: rgba(255, 255, 255, 0.9);
      }

      .problem-point .icon {
        flex-shrink: 0;
        width: 32px;
        height: 32px;
        background: #ef4444;
        color: white;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 900;
        font-size: 1.5rem;
      }

      .solution-box-bold {
        background: linear-gradient(135deg, rgba(255, 77, 0, 0.2) 0%, rgba(255, 215, 0, 0.1) 100%);
        border: 2px solid var(--primary);
        border-radius: var(--radius-md);
        padding: var(--space-xl);
        margin-top: var(--space-xl);
      }

      .solution-headline {
        color: var(--accent);
        font-size: 1.75rem;
        margin-top: var(--space-md);
        margin-bottom: var(--space-lg);
        text-align: center;
      }

      /* Approach/Phases Section */
      .approach-bold {
        background: var(--bg);
      }

      .phases-bold {
        display: grid;
        gap: var(--space-2xl);
        margin-top: var(--space-2xl);
      }

      .phase-card-bold {
        background: var(--surface);
        border: 2px solid var(--border);
        padding: var(--space-xl);
        position: relative;
        transition: all var(--transition-base);
      }

      .phase-card-bold:hover {
        border-color: var(--primary);
        transform: translateX(10px);
      }

      .phase-number-large {
        position: absolute;
        top: -20px;
        left: var(--space-lg);
        font-size: 6rem;
        font-weight: 900;
        color: var(--primary);
        opacity: 0.1;
        line-height: 1;
      }

      .phase-header-bold {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: var(--space-lg);
        padding-bottom: var(--space-md);
        border-bottom: 2px solid var(--border);
        position: relative;
        z-index: 1;
      }

      .phase-title-bold {
        font-size: 2rem;
        margin: 0;
        color: var(--primary);
      }

      .phase-duration-bold {
        font-size: 0.875rem;
        font-weight: 700;
        color: rgba(255, 255, 255, 0.6);
        text-transform: uppercase;
        letter-spacing: 0.1em;
      }

      .phase-content-bold {
        position: relative;
        z-index: 1;
      }

      .phase-block {
        margin-bottom: var(--space-lg);
      }

      .block-title {
        color: var(--primary);
        font-size: 1rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        margin-bottom: var(--space-md);
      }

      .phase-block p {
        color: rgba(255, 255, 255, 0.8);
        line-height: 1.7;
        margin-bottom: var(--space-sm);
      }

      .deliverables-list-bold {
        display: flex;
        flex-wrap: wrap;
        gap: var(--space-sm);
      }

      .deliverable-pill {
        background: rgba(255, 77, 0, 0.2);
        border: 1px solid rgba(255, 77, 0, 0.4);
        padding: var(--space-xs) var(--space-md);
        font-size: 0.875rem;
        color: rgba(255, 255, 255, 0.9);
      }

      .phase-pricing {
        display: flex;
        gap: var(--space-xl);
        margin-top: var(--space-lg);
        padding-top: var(--space-lg);
        border-top: 2px solid var(--border);
      }

      .price-item {
        flex: 1;
      }

      .price-label {
        display: block;
        font-size: 0.75rem;
        font-weight: 700;
        color: rgba(255, 255, 255, 0.5);
        text-transform: uppercase;
        letter-spacing: 0.1em;
        margin-bottom: var(--space-xs);
      }

      .price-value {
        display: block;
        font-size: 1.25rem;
        font-weight: 900;
        color: var(--accent);
      }

      /* Deliverables Section */
      .deliverables-bold {
        background: var(--surface);
      }

      .deliverables-grid-bold {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: var(--space-md);
        margin: var(--space-2xl) 0;
      }

      .deliverable-item-bold {
        background: var(--bg);
        border: 1px solid var(--border);
        padding: var(--space-lg);
        display: flex;
        gap: var(--space-md);
        transition: all var(--transition-base);
      }

      .deliverable-item-bold:hover {
        border-color: var(--primary);
        transform: translateY(-5px);
      }

      .item-number {
        flex-shrink: 0;
        width: 48px;
        height: 48px;
        background: var(--primary);
        color: white;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 900;
        font-size: 1.25rem;
      }

      .item-content h4 {
        font-size: 1rem;
        margin-bottom: var(--space-xs);
        color: white;
      }

      .item-content p {
        font-size: 0.875rem;
        color: rgba(255, 255, 255, 0.6);
        margin: 0;
      }

      .ownership-banner {
        background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%);
        padding: var(--space-xl);
        text-align: center;
        margin-top: var(--space-2xl);
      }

      .ownership-banner h3 {
        font-size: 2rem;
        margin-bottom: var(--space-sm);
        color: white;
      }

      .ownership-banner p {
        font-size: 1.125rem;
        color: white;
        margin: 0;
      }

      /* Results/Case Studies Section */
      .results-bold {
        background: var(--bg);
      }

      .case-studies-bold {
        display: grid;
        gap: var(--space-2xl);
        margin: var(--space-2xl) 0;
      }

      .case-study-bold {
        background: var(--surface);
        border: 2px solid var(--border);
        padding: var(--space-xl);
      }

      .case-header-bold {
        margin-bottom: var(--space-lg);
        padding-bottom: var(--space-lg);
        border-bottom: 2px solid var(--border);
      }

      .case-header-bold h3 {
        font-size: 1.75rem;
        margin-bottom: var(--space-sm);
        color: white;
      }

      .revenue-badge {
        display: inline-block;
        background: rgba(255, 77, 0, 0.2);
        border: 1px solid rgba(255, 77, 0, 0.4);
        color: var(--primary);
        padding: var(--space-xs) var(--space-md);
        font-size: 0.875rem;
        font-weight: 700;
      }

      .case-grid {
        display: grid;
        gap: var(--space-lg);
        margin-bottom: var(--space-lg);
      }

      .case-block {
        background: var(--bg);
        border-left: 4px solid var(--border);
        padding: var(--space-md);
      }

      .thought-block {
        border-left-color: #ef4444;
      }

      .found-block {
        border-left-color: #f59e0b;
      }

      .roadmap-block {
        border-left-color: #10b981;
      }

      .block-label {
        font-size: 0.75rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: rgba(255, 255, 255, 0.5);
        margin-bottom: var(--space-sm);
      }

      .quote {
        font-style: italic;
        font-size: 1.125rem;
        color: rgba(255, 255, 255, 0.8);
        margin: 0;
      }

      .findings-list,
      .roadmap-list {
        list-style: none;
        padding-left: 0;
      }

      .findings-list li,
      .roadmap-list li {
        padding: var(--space-xs) 0;
        color: rgba(255, 255, 255, 0.8);
      }

      .outcome-block {
        background: linear-gradient(135deg, rgba(16, 185, 129, 0.2) 0%, rgba(16, 185, 129, 0.05) 100%);
        border: 2px solid rgba(16, 185, 129, 0.3);
        padding: var(--space-lg);
      }

      .outcome-label {
        font-size: 0.75rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: #10b981;
        margin-bottom: var(--space-sm);
      }

      .outcome-block p {
        font-size: 1.125rem;
        color: rgba(255, 255, 255, 0.9);
        margin: 0;
        font-weight: 600;
      }

      .pattern-banner {
        background: var(--primary);
        color: white;
        padding: var(--space-xl);
        text-align: center;
        font-size: 1.25rem;
        font-weight: 700;
        line-height: 1.6;
      }

      /* Fit Section */
      .fit-bold {
        background: var(--surface);
      }

      .fit-grid-bold {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
        gap: var(--space-xl);
        margin-top: var(--space-2xl);
      }

      .fit-card-bold {
        background: var(--bg);
        border: 3px solid var(--border);
        padding: var(--space-xl);
        position: relative;
      }

      .fit-icon {
        position: absolute;
        top: -30px;
        right: var(--space-lg);
        width: 60px;
        height: 60px;
        background: var(--bg);
        border: 3px solid var(--border);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 2rem;
        font-weight: 900;
      }

      .good-fit-bold {
        border-color: #10b981;
      }

      .good-fit-bold .fit-icon {
        border-color: #10b981;
        color: #10b981;
      }

      .bad-fit-bold {
        border-color: #ef4444;
      }

      .bad-fit-bold .fit-icon {
        border-color: #ef4444;
        color: #ef4444;
      }

      .fit-card-bold h3 {
        font-size: 1.5rem;
        margin-bottom: var(--space-lg);
        padding-bottom: var(--space-md);
        border-bottom: 2px solid var(--border);
      }

      .fit-points {
        margin-bottom: var(--space-lg);
      }

      .fit-point {
        padding: var(--space-sm) 0;
        color: rgba(255, 255, 255, 0.8);
        font-size: 1rem;
      }

      .fit-cta-bold {
        background: rgba(255, 77, 0, 0.1);
        border: 1px solid rgba(255, 77, 0, 0.3);
        padding: var(--space-md);
        font-size: 0.875rem;
        font-weight: 600;
        color: rgba(255, 255, 255, 0.9);
        line-height: 1.6;
      }

      /* Comparison Section */
      .comparison-bold {
        background: var(--bg);
      }

      .comparison-table {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: var(--space-xl);
        margin: var(--space-2xl) 0;
      }

      .comparison-option {
        background: var(--surface);
        border: 2px solid var(--border);
        padding: var(--space-xl);
        position: relative;
      }

      .comparison-option.recommended {
        border-color: var(--primary);
        border-width: 3px;
      }

      .recommended-badge {
        position: absolute;
        top: -15px;
        left: 50%;
        transform: translateX(-50%);
        background: var(--primary);
        color: white;
        padding: 0.5rem 1.5rem;
        font-size: 0.75rem;
        font-weight: 900;
        text-transform: uppercase;
        letter-spacing: 0.1em;
      }

      .option-title {
        font-size: 1.75rem;
        margin-bottom: var(--space-lg);
        padding-bottom: var(--space-md);
        border-bottom: 2px solid var(--border);
      }

      .option-details {
        margin-bottom: var(--space-lg);
      }

      .detail-row {
        display: flex;
        gap: var(--space-sm);
        padding: var(--space-sm) 0;
        font-size: 0.875rem;
      }

      .detail-icon {
        flex-shrink: 0;
        font-weight: 900;
      }

      .detail-row.positive .detail-icon {
        color: #10b981;
      }

      .detail-row.negative .detail-icon {
        color: #ef4444;
      }

      .detail-row.warning .detail-icon {
        color: #f59e0b;
      }

      .detail-row.highlight {
        background: rgba(255, 77, 0, 0.1);
        padding: var(--space-sm);
        margin: var(--space-sm) 0;
      }

      .detail-row.highlight .detail-icon {
        color: var(--accent);
      }

      .option-meta {
        border-top: 2px solid var(--border);
        padding-top: var(--space-md);
      }

      .meta-row {
        display: flex;
        justify-content: space-between;
        padding: var(--space-xs) 0;
        font-size: 0.875rem;
        color: rgba(255, 255, 255, 0.7);
      }

      .meta-row strong {
        color: white;
      }

      .comparison-note {
        text-align: center;
        font-size: 1rem;
        color: rgba(255, 255, 255, 0.7);
        line-height: 1.7;
      }

      /* FAQ Section */
      .faq-bold {
        background: var(--surface);
      }

      .faq-accordion {
        margin-top: var(--space-2xl);
      }

      .faq-item-bold {
        background: var(--bg);
        border: 2px solid var(--border);
        padding: var(--space-xl);
        margin-bottom: var(--space-lg);
        transition: all var(--transition-base);
      }

      .faq-item-bold:hover {
        border-color: var(--primary);
      }

      .faq-q {
        display: flex;
        gap: var(--space-md);
        align-items: flex-start;
        margin-bottom: var(--space-md);
      }

      .q-number {
        flex-shrink: 0;
        background: var(--primary);
        color: white;
        padding: 0.5rem 0.75rem;
        font-weight: 900;
        font-size: 0.875rem;
      }

      .faq-q h3 {
        color: white;
        font-size: 1.25rem;
        margin: 0;
      }

      .faq-a {
        padding-left: calc(var(--space-md) + 2.5rem);
        color: rgba(255, 255, 255, 0.7);
        line-height: 1.7;
      }

      .faq-a p {
        margin-bottom: var(--space-md);
      }

      .faq-a p:last-child {
        margin-bottom: 0;
      }

      /* Final CTA Section */
      .final-cta-bold {
        background: var(--bg);
        padding: var(--space-3xl) 0;
      }

      .cta-box-bold {
        background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%);
        padding: var(--space-3xl);
        text-align: center;
        position: relative;
        overflow: hidden;
      }

      .cta-box-bold::before {
        content: '';
        position: absolute;
        top: -50%;
        right: -50%;
        width: 200%;
        height: 200%;
        background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%);
        animation: pulse 3s ease-in-out infinite;
      }

      @keyframes pulse {
        0%, 100% { transform: scale(1); opacity: 1; }
        50% { transform: scale(1.1); opacity: 0.8; }
      }

      .cta-icon {
        font-size: 3rem;
        margin-bottom: var(--space-md);
      }

      .cta-box-bold h2 {
        color: white;
        font-size: clamp(2rem, 5vw, 3rem);
        margin-bottom: var(--space-lg);
        position: relative;
        z-index: 1;
      }

      .cta-box-bold p {
        font-size: 1.125rem;
        color: rgba(255, 255, 255, 0.95);
        margin-bottom: var(--space-lg);
        position: relative;
        z-index: 1;
      }

      .cta-box-bold .btn-primary-bold {
        background: white;
        color: var(--primary);
        border-color: white;
        position: relative;
        z-index: 1;
      }

      .cta-box-bold .btn-primary-bold:hover {
        background: var(--bg);
        color: white;
        border-color: white;
      }

      .cta-secondary-bold {
        margin-top: var(--space-lg);
        color: rgba(255, 255, 255, 0.9);
        font-size: 1rem;
        position: relative;
        z-index: 1;
      }

      /* Footer */
      .footer-bold {
        background: var(--secondary);
        padding: var(--space-2xl) 0;
      }

      .footer-content {
        text-align: center;
      }

      .footer-works,
      .footer-findings {
        color: rgba(255, 255, 255, 0.6);
        font-size: 0.875rem;
        margin-bottom: var(--space-sm);
      }

      /* Responsive */
      @media (max-width: 768px) {
        .hero-bold {
          min-height: auto;
          padding: var(--space-2xl) 0;
        }

        .comparison-table,
        .fit-grid-bold,
        .deliverables-grid-bold {
          grid-template-columns: 1fr;
        }

        .phase-pricing {
          flex-direction: column;
          gap: var(--space-md);
        }

        .cta-group-bold {
          flex-direction: column;
        }

        .btn-bold {
          width: 100%;
          justify-content: center;
        }
      }
    </style>
  `;
}
