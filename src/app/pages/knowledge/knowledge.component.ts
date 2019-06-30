import { Component, ViewChild } from '@angular/core';
import { RingComponent } from './ring/ring.component';

@Component({
  selector: 'app-knowledge',
  templateUrl: './knowledge.component.html',
  styleUrls: ['./knowledge.component.scss']
})

export class KnowledgeComponent {
  @ViewChild('center', {static:false})
  center: RingComponent;
  centerHijacked : boolean = false

  colors = ["4CC790","eb992e","b24cc7","2e90eb"]
  rings = [
    {title: "Academic", icon: 'assets/icons/academic.png', color: this.colors[0], description:"Universidad de Buenos Aires"},
    {title: "Certificates", icon: 'assets/icons/diploma.png', color: this.colors[1], description:"Educación IT"},
    {title: "Coding", icon: 'assets/icons/coding.png', color: this.colors[2], description:"Python, Angular, Git"},
    {title: "Languages", icon: 'assets/icons/language-skills.png', color: this.colors[3], description:"English, Spanish, German"},
  ]

  ringClicked(ring: RingComponent): void{
    this.center.setColor(ring.color)
    this.center.setIcon(ring.icon);
    this.center.title = ring.title;
    this.center.description = ring.description;
    this.centerHijacked = true;
  }

}