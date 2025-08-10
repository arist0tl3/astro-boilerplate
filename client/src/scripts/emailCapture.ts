import { GraphQLClient } from 'graphql-request';
import { CollectEmailDocument } from '../generated';

function setupEmailCapture() {
  const form = document.querySelector<HTMLFormElement>('[data-email-form]');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const target = e.currentTarget as HTMLFormElement;
    const emailInput = target.querySelector<HTMLInputElement>('input[name="email"]');
    const messageEl = target.querySelector<HTMLDivElement>('[data-message]');
    const email = (emailInput?.value || '').trim();
    if (!messageEl) return;
    messageEl.textContent = '';

    if (!email) {
      messageEl.textContent = 'Please enter an email.';
      messageEl.className = 'text-red-600 text-sm mt-2';
      return;
    }

    try {
      const client = new GraphQLClient('http://localhost:4000');
      const data = await client.request(CollectEmailDocument, { email });
      const result = (data as any)?.collectEmail;
      if (result?.success) {
        messageEl.textContent = "Thanks! You're on the list.";
        messageEl.className = 'text-green-700 text-sm mt-2';
        target.reset();
      } else {
        messageEl.textContent = result?.error || 'Something went wrong.';
        messageEl.className = 'text-red-600 text-sm mt-2';
      }
    } catch (err) {
      messageEl.textContent = 'Network error. Please try again.';
      messageEl.className = 'text-red-600 text-sm mt-2';
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', setupEmailCapture);
} else {
  setupEmailCapture();
}


