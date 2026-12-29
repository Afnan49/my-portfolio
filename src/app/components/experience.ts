import { Component, input } from '@angular/core';
import { Job } from '../content/portfolio.model';

@Component({
  selector: 'app-experience',
  template: `
    <ol>
      @for (job of jobs(); track job.period) {
        <li>
          <p class="label">{{ job.period }}</p>
          <div>
            <h3>{{ job.title }}</h3>
            <p class="place">{{ job.place }}</p>
            <p>{{ job.summary }}</p>
          </div>
        </li>
      }
    </ol>
  `,
  styles: `
    li {
      display: grid;
      grid-template-columns: 220px 1fr;
      gap: 32px;
      padding: 28px 0;
      border-top: 1px solid var(--line);
    }
    .label {
      padding-top: 6px;
    }
    div {
      display: grid;
      gap: 6px;
    }
    .place {
      color: var(--text);
      font-size: 14px;
      font-weight: 500;
      line-height: 1.4;
    }
    @media (max-width: 809px) {
      li {
        grid-template-columns: 1fr;
        gap: 8px;
        padding: 24px 0;
      }
      .label {
        padding-top: 0;
      }
    }
  `,
})
export class Experience {
  readonly jobs = input.required<Job[]>();
}
