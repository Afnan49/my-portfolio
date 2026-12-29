import { Component, input } from '@angular/core';
import { SkillGroup } from '../content/portfolio.model';
import { TagList } from './tag-list';

@Component({
  selector: 'app-skills',
  imports: [TagList],
  template: `
    @for (group of groups(); track group.name) {
      <div>
        <h3>{{ group.name }}</h3>
        <app-tag-list [tags]="group.items" />
      </div>
    }
  `,
  styles: `
    :host {
      display: grid;
      gap: 28px;
    }
    div {
      display: grid;
      grid-template-columns: 260px 1fr;
      align-items: start;
      gap: 32px;
    }
    @media (max-width: 809px) {
      div {
        grid-template-columns: 1fr;
        gap: 12px;
      }
    }
  `,
})
export class Skills {
  readonly groups = input.required<SkillGroup[]>();
}
