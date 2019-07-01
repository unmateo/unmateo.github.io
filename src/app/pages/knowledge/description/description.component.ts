import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-knowledge-description',
  templateUrl: './description.component.html',
  styleUrls: ['./description.component.scss']
})

export class KnowledgeDescription {
  @Input() color: string;
  @Input() title: string;
}
