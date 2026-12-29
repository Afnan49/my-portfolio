import { NgOptimizedImage } from '@angular/common';
import { Component, input } from '@angular/core';
import { Stat } from '../content/portfolio.model';
import { contact } from '../content/shared';

@Component({
  selector: 'app-hero',
  imports: [NgOptimizedImage],
  template: `
    <div class="top">
      <div class="text">
        <p class="label">{{ role() }} in Cairo</p>
        <h1>{{ name }}</h1>
        <p class="intro">{{ intro() }}</p>
        <div class="actions">
          <a class="button" href="#projects">See my projects</a>
          <a class="button" href="#contact">Contact me</a>
        </div>
      </div>
      <img
        ngSrc="images/portrait.webp"
        width="800"
        height="920"
        priority
        [alt]="'Portrait of ' + name"
      />
    </div>

    <dl>
      @for (stat of stats(); track stat.value) {
        <div>
          <dt>{{ stat.label }}</dt>
          <dd>{{ stat.value }}</dd>
        </div>
      }
    </dl>
  `,
  styles: `
    :host,
    .text {
      display: grid;
    }
    :host {
      gap: 48px;
    }
    .top {
      display: grid;
      grid-template-columns: 1fr 400px;
      align-items: center;
      gap: 64px;
    }
    .text {
      gap: 24px;
    }
    .intro {
      font-size: 20px;
      font-weight: 500;
      line-height: 1.6;
      text-wrap: pretty;
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
    }
    img {
      width: 100%;
      height: auto;
      border: 1px solid var(--line);
      border-radius: 20px;
    }
    dl {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 32px;
      padding-top: 32px;
      border-top: 1px solid var(--line);
    }
    dl div {
      display: flex;
      flex-direction: column-reverse;
      justify-content: flex-end;
      gap: 4px;
    }
    dd {
      color: var(--text);
      font-size: var(--heading-3);
      font-weight: 700;
      line-height: 1.25;
      letter-spacing: -0.01em;
    }
    @media (max-width: 1199px) {
      .top {
        grid-template-columns: 1fr 300px;
        gap: 48px;
      }
      .intro {
        font-size: 18px;
      }
    }
    @media (max-width: 809px) {
      .top,
      dl {
        grid-template-columns: 1fr;
      }
      .top {
        gap: 32px;
      }
      dl {
        gap: 24px;
      }
    }
  `,
})
export class Hero {
  readonly role = input.required<string>();
  readonly intro = input.required<string>();
  readonly stats = input.required<Stat[]>();

  protected readonly name = contact.name;
}
