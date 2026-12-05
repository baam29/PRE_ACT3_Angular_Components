import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Proficiency } from '../proficiency';

@Component({
  selector: 'app-directives',
  imports: [FormsModule],
  templateUrl: './directives.html',
  styleUrl: './directives.css'
})
export class Directives {
  // @if
  showProjects = true;

  // @for
  projects = [
    { name: 'Personal CV Website', tech: 'Angular' },
    { name: 'Manga & Manhwa Personal Library', tech: 'PHP' },
    { name: 'Restaurant Explorer', tech: 'HTML and MongoDB' },
    { name: 'Personal Budget Tracker', tech: 'PHP and MySQL' }
  ];

  // @switch
  selectedLevel = 'All';
  proficiencies: Proficiency[] = [
    { tool: 'Visual Studio Code', level: 'Advanced' },
    { tool: 'Git and GitHub', level: 'Intermediate' },
    { tool: 'Node.js and npm', level: 'Intermediate' },
    { tool: 'Angular CLI', level: 'Beginner' },
    { tool: 'PHP', level: 'Intermediate' },
    { tool: 'Dart', level: 'Beginner' },
    { tool: 'HTML and CSS', level: 'Advanced' },
    { tool: 'JavaScript', level: 'Advanced' },
    { tool: 'MongoDB & MySQL', level: 'Intermediate' }
  ];

  toggleProjects() {
    this.showProjects = !this.showProjects;
  }

  filteredProficiencies() {
    if (this.selectedLevel === 'All') {
      return this.proficiencies;
    }
    return this.proficiencies.filter(item => item.level === this.selectedLevel);
  }
}