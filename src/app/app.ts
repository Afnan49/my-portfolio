import { Component } from '@angular/core';
import { Contact } from './components/contact';
import { Experience } from './components/experience';
import { Hero } from './components/hero';
import { ProjectCard } from './components/project-card';
import { SiteHeader } from './components/site-header';
import { Skills } from './components/skills';
import { portfolio } from './content/portfolio';

@Component({
  selector: 'app-root',
  imports: [Contact, Experience, Hero, ProjectCard, SiteHeader, Skills],
  templateUrl: './app.html',
})
export class App {
  protected readonly portfolio = portfolio;
}
