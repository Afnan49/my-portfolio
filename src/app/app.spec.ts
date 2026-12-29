import { ComponentFixture, TestBed } from '@angular/core/testing';
import { App } from './app';
import { portfolio as frontEnd } from './content/portfolio.front-end';
import { portfolio as fullStack } from './content/portfolio.full-stack';

describe('App', () => {
  let fixture: ComponentFixture<App>;
  let page: HTMLElement;

  beforeEach(async () => {
    fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    page = fixture.nativeElement;
  });

  it('shows the name as the only main heading', () => {
    const headings = page.querySelectorAll('h1');
    expect(headings.length).toBe(1);
    expect(headings[0].textContent).toContain('Afnan Mahmoud');
  });

  it('shows one card for each project', () => {
    expect(page.querySelectorAll('app-project-card').length).toBe(fullStack.projects.length);
  });

  it('has a section for every link in the menu', () => {
    const links = page.querySelectorAll<HTMLAnchorElement>('nav a');
    expect(links.length).toBeGreaterThan(0);
    links.forEach((link) => {
      expect(page.querySelector(link.getAttribute('href')!)).not.toBeNull();
    });
  });
});

describe('content', () => {
  for (const portfolio of [fullStack, frontEnd]) {
    it(`gives every ${portfolio.role} project an image description and unique title`, () => {
      const titles = portfolio.projects.map((project) => project.title);
      expect(new Set(titles).size).toBe(titles.length);
      expect(portfolio.projects.every((project) => project.image.alt.length > 0)).toBe(true);
    });
  }
});
