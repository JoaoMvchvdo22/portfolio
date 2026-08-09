import { Component, computed, signal } from '@angular/core';
import { ArrowRight, LucideAngularModule, Mail } from 'lucide-angular';
import { Technology, TechnologyCategory, TechnologyCategoryOption } from './models/technology';
import { TechnologyCard } from './components/technology-card/technology-card';
import { siAngular, siGit, siHtml5, siNodedotjs, siSass, siTypescript } from 'simple-icons';

@Component({
  selector: 'app-home',
  imports: [LucideAngularModule, TechnologyCard],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  readonly ArrowRight = ArrowRight;
  readonly Mail = Mail;

  technologies: Technology[] = [
    {
      name: 'Angular',
      category: 'Front-end',
      icon: siAngular
    },
    {
      name: 'TypeScript',
      category: 'Language',
      icon: siTypescript
    },
    {
      name: 'Java',
      category: 'Back-end',
      iconPath: '/icons/java.svg'
    },
    {
      name: 'Node.js',
      category: 'Back-end',
      icon: siNodedotjs
    },
    {
      name: 'HTML',
      category: 'Front-end',
      icon: siHtml5
    },
    {
      name: 'SCSS',
      category: 'Front-end',
      icon: siSass
    },
    {
      name: 'Git',
      category: 'Tool',
      icon: siGit
    }
  ];

  selectedCategory = signal<TechnologyCategory | 'All'>('All');

  filteredTechnologies = computed(() => {
    const category = this.selectedCategory();

    if (category === 'All') {
      return this.technologies;
    }

    return this.technologies.filter(
      technology => technology.category === category
    );
  });

  categories: TechnologyCategoryOption[] = [
    {
      value: 'All',
      label: 'Todas'
    },
    {
      value: 'Front-end',
      label: 'Front-end'
    },
    {
      value: 'Back-end',
      label: 'Back-end'
    },
    {
      value: 'Language',
      label: 'Linguagens'
    },
    {
      value: 'Tool',
      label: 'Ferramentas'
    }
  ];

  selectCategory(category: TechnologyCategory | 'All') {
    this.selectedCategory.set(category);
  }

}
