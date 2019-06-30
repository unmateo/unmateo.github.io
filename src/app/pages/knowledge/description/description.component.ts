import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-knowledge-description',
  template: '<h2>{{ title }}</h2><p> {{ description }} </p>'
})

export class KnowledgeDescription {
  
  @Input() color: string;
  @Input() title: string;
  @Input() description: string;
  
}
