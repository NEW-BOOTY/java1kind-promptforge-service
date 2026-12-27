/* Copyright © 2026 Devin B. Royal. All Rights Reserved. */
'use strict';

class PromptForgeApp {
  constructor() {
    this.navToggle = document.querySelector('.nav-toggle');
    this.navLinks = document.querySelector('#nav-links');
    this.copyButton = document.querySelector('[data-copy-prompt]');
    this.copyStatus = document.querySelector('.copy-status');
    this.usecase = document.querySelector('#usecase');
    this.complexity = document.querySelector('#complexity');
    this.security = document.querySelector('#security');
    this.resultTitle = document.querySelector('#result-title');
    this.resultCopy = document.querySelector('#result-copy');
    this.leadForm = document.querySelector('#lead-form');
    this.formStatus = document.querySelector('#form-status');
    this.summaryBox = document.querySelector('#request-summary');
    this.revealItems = document.querySelectorAll('.reveal');
  }

  init() {
    this.bindNavigation();
    this.bindCopyButton();
    this.bindEstimator();
    this.bindLeadForm();
    this.bindRevealObserver();
    this.updateRecommendation();
  }

  bindNavigation() {
    if (!this.navToggle || !this.navLinks) return;

    this.navToggle.addEventListener('click', () => {
      const isOpen = this.navLinks.classList.toggle('open');
      this.navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    this.navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        this.navLinks.classList.remove('open');
        this.navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  bindCopyButton() {
    if (!this.copyButton) return;

    this.copyButton.addEventListener('click', async () => {
      const samplePrompt = [
        'Act as an elite AI prompt engineer.',
        'Transform my business goal into a reusable prompt system.',
        'Include role, context, constraints, step-by-step workflow, output format, validation checks, and improvement loop.',
        'Ask only essential questions and produce a ready-to-use final prompt.'
      ].join(' ');

      try {
        await navigator.clipboard.writeText(samplePrompt);
        this.copyStatus.textContent = 'Sample prompt copied.';
      } catch (error) {
        this.copyStatus.textContent = 'Copy failed. Select the console text manually.';
      }

      window.setTimeout(() => {
        this.copyStatus.textContent = '';
      }, 2600);
    });
  }

  bindEstimator() {
    [this.usecase, this.complexity, this.security].forEach((element) => {
      if (element) element.addEventListener('input', () => this.updateRecommendation());
    });
  }

  updateRecommendation() {
    if (!this.usecase || !this.complexity || !this.resultTitle || !this.resultCopy) return;

    const value = this.usecase.value;
    const level = Number(this.complexity.value);
    const secure = this.security.checked;

    const usecaseMap = {
      business: 'business workflow engine',
      content: 'content creation command system',
      coding: 'production-code generation directive',
      automation: 'automation prompt chain',
      brand: 'custom AI persona operating system'
    };

    let title = 'Prompt System Pro';
    if (level <= 2) title = 'Prompt Starter';
    if (level >= 4) title = 'Enterprise Prompt Engine';

    const safetyText = secure
      ? ' Includes safety rules, validation, error checks, and misuse-resistant boundaries.'
      : ' Focused on speed and creative output with lighter validation.';

    this.resultTitle.textContent = title;
    this.resultCopy.textContent =
      `Recommended: a ${usecaseMap[value] || 'custom prompt system'} with reusable structure, role definition, context loading, output rules, and refinement logic.${safetyText}`;
  }

  bindLeadForm() {
    if (!this.leadForm || !this.summaryBox) return;

    this.leadForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const formData = new FormData(this.leadForm);
      const name = String(formData.get('name') || '').trim();
      const email = String(formData.get('email') || '').trim();
      const message = String(formData.get('message') || '').trim();

      if (!name || !email || !message) {
        this.formStatus.textContent = 'Complete all fields first.';
        this.formStatus.style.color = 'var(--danger)';
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        this.formStatus.textContent = 'Enter a valid email address.';
        this.formStatus.style.color = 'var(--danger)';
        return;
      }

      const summary = [
        'REQUEST SUMMARY',
        '---------------',
        `Name: ${name}`,
        `Email: ${email}`,
        '',
        'Project Need:',
        message,
        '',
        'Next Step:',
        'Connect this form to a Cloudflare Worker, Formspree, Basin, Tally, HubSpot, or your own backend endpoint.'
      ].join('\n');

      this.summaryBox.hidden = false;
      this.summaryBox.textContent = summary;
      this.formStatus.textContent = 'Request summary generated below.';
      this.formStatus.style.color = 'var(--success)';
    });
  }

  bindRevealObserver() {
    if (!('IntersectionObserver' in window)) {
      this.revealItems.forEach((item) => item.classList.add('visible'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16 });

    this.revealItems.forEach((item) => observer.observe(item));
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new PromptForgeApp().init();
});
/* Copyright © 2026 Devin B. Royal. All Rights Reserved. */
