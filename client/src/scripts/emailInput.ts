class EmailCaptureInput extends HTMLElement {
  private inputEl: HTMLInputElement | null = null;

  constructor() {
    super();
    const shadow = this.attachShadow({ mode: 'closed' });
    const wrapper = document.createElement('div');
    const style = document.createElement('style');
    style.textContent = `
      :host { display: block; }
      input {
        width: 100%;
        border-radius: 0.375rem; /* rounded-md */
        border: 1px solid rgb(229 231 235); /* border gray-200 */
        padding: 0.75rem 1rem; /* px-4 py-3 */
        outline: none;
      }
      input:focus { box-shadow: 0 0 0 2px rgba(0,0,0,0.1); }
    `;
    const input = document.createElement('input');
    input.type = 'text';
    input.setAttribute('inputmode', 'email');
    input.setAttribute('autocomplete', 'off');
    input.setAttribute('autocapitalize', 'off');
    input.setAttribute('spellcheck', 'false');
    input.placeholder = this.getAttribute('placeholder') || 'you@example.com';
    input.required = this.hasAttribute('required');
    this.inputEl = input;
    wrapper.appendChild(input);
    shadow.appendChild(style);
    shadow.appendChild(wrapper);
  }

  get value(): string {
    return this.inputEl?.value?.trim() || '';
  }
}

customElements.define('email-capture-input', EmailCaptureInput);


