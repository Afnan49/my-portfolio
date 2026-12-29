import { Component, input } from '@angular/core';
import { contact } from '../content/shared';

@Component({
  selector: 'app-contact',
  template: `
    <p class="note">{{ note() }}</p>
    <a class="text-link email" [href]="mailTo">{{ contact.email }}</a>
    <div>
      <a class="button" [href]="mailTo">Email me</a>
      <a class="button" [href]="contact.linkedIn" target="_blank" rel="noopener">LinkedIn</a>
      <a class="button" [href]="contact.gitHub" target="_blank" rel="noopener">GitHub</a>
    </div>
  `,
  styles: `
    :host {
      display: grid;
      justify-items: start;
      gap: 40px;
    }
    .note {
      font-size: 18px;
      font-weight: 500;
    }
    .email {
      font-size: clamp(18px, 5.4vw, var(--heading-3));
      font-weight: 700;
      overflow-wrap: anywhere;
    }
    div {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
    }
  `,
})
export class Contact {
  readonly note = input.required<string>();

  protected readonly contact = contact;
  protected readonly mailTo = `mailto:${contact.email}`;
}
