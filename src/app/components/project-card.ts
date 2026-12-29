import { NgOptimizedImage } from '@angular/common';
import { Component, input } from '@angular/core';
import { Project } from '../content/portfolio.model';
import { TagList } from './tag-list';

@Component({
  selector: 'app-project-card',
  imports: [NgOptimizedImage, TagList],
  template: `
    @let item = project();
    <article>
      <img [ngSrc]="item.image.src" [alt]="item.image.alt" width="1120" height="700" />
      <div class="details">
        <p class="label">{{ item.role }}</p>
        <h3>{{ item.title }}</h3>
        <p>{{ item.summary }}</p>
        <ul>
          @for (highlight of item.highlights; track highlight) {
            <li>{{ highlight }}</li>
          }
        </ul>
        <app-tag-list [tags]="item.tags" />
        @if (item.link; as link) {
          <a class="text-link" [href]="link.href" target="_blank" rel="noopener">
            {{ link.label }}<span class="visually-hidden"> of {{ item.title }}</span>
          </a>
        }
      </div>
    </article>
  `,
  styles: `
    article {
      display: grid;
      grid-template-columns: 544fr 488fr;
      align-items: center;
      gap: 48px;
    }
    img {
      width: 100%;
      height: auto;
      border: 1px solid var(--line);
      border-radius: 16px;
    }
    .details {
      display: grid;
      gap: 16px;
    }
    ul {
      display: grid;
      gap: 6px;
      color: var(--text);
    }
    .text-link {
      justify-self: start;
      font-size: 14px;
      font-weight: 500;
    }
    @media (max-width: 1199px) {
      article {
        gap: 32px;
      }
    }
    @media (max-width: 809px) {
      article {
        grid-template-columns: 1fr;
        gap: 24px;
      }
    }
  `,
})
export class ProjectCard {
  readonly project = input.required<Project>();
}
