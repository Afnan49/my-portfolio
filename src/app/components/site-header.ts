import { Component } from '@angular/core';
import { contact } from '../content/shared';

@Component({
  selector: 'app-site-header',
  template: `
    <nav class="container" aria-label="Main">
      <a href="#intro">{{ name }}</a>
      <ul>
        <li><a href="#projects">Projects</a></li>
        <li class="wide-only"><a href="#experience">Experience</a></li>
        <li class="wide-only"><a href="#skills">Skills</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  `,
  styles: `
    :host {
      position: sticky;
      top: 0;
      z-index: 5;
      display: block;
      padding: 0 var(--gutter);
      background: var(--background);
      border-bottom: 1px solid var(--line);
    }
    nav,
    ul {
      display: flex;
      align-items: center;
    }
    nav {
      justify-content: space-between;
      min-height: 59px;
    }
    ul {
      gap: 28px;
    }
    a {
      padding: 8px 0;
      color: var(--text);
      font-size: 14px;
      font-weight: 500;
      text-decoration: none;
    }
    a:hover {
      color: var(--accent);
    }
    @media (max-width: 809px) {
      ul {
        gap: 18px;
      }
      .wide-only {
        display: none;
      }
    }
  `,
})
export class SiteHeader {
  protected readonly name = contact.name;
}
