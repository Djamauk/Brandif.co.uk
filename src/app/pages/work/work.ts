import { Component } from '@angular/core';

@Component({
  selector: 'app-work',
  templateUrl: './work.html',
  standalone: false
})
export class WorkComponent {
  selectedCategory: string = 'All';
  
  categories = [
    'All', 'AI Solutions', 'Web Development', 'eCommerce', 'Branding', 'Marketing', 'SEO'
  ];

  caseStudies = [
    {
      title: 'AI Transformation',
      category: 'AI Solutions',
      image: 'images/ai-chatbot-hero.webp'
    },
    {
      title: 'eCommerce Scaling',
      category: 'eCommerce',
      image: 'images/ecommerce-hero.webp'
    },
    {
      title: 'Global SEO Success',
      category: 'SEO',
      image: 'images/seo-hero.webp'
    }
  ];

  setCategory(category: string) {
    this.selectedCategory = category;
  }

  get filteredCaseStudies() {
    if (this.selectedCategory === 'All') return this.caseStudies;
    return this.caseStudies.filter(cs => cs.category === this.selectedCategory);
  }
}
