import { Component, input } from '@angular/core';

@Component({
  selector: 'app-tag-list',
  template: `
    <ul>
      @for (tag of tags(); track tag) {
        <li>{{ tag }}</li>
      }
    </ul>
  `,
  styles: `
    ul {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    li {
      padding: 5px 11px;
      border: 1px solid var(--line);
      border-radius: 8px;
      color: var(--text);
      font-size: 14px;
      font-weight: 500;
      line-height: 1.4;
    }
  `,
})
export class TagList {
  readonly tags = input.required<string[]>();
}
