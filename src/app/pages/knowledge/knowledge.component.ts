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
  lastClicked: RingComponent;

  colors = ["4CC790","eb992e","b24cc7","2e90eb"]
  rings = [
    {title: "Academic", icon: 'assets/icons/academic.png', color: this.colors[0]},
    {title: "Certificates", icon: 'assets/icons/diploma.png', color: this.colors[1]},
    {title: "Coding", icon: 'assets/icons/coding.png', color: this.colors[2]},
    {title: "Languages", icon: 'assets/icons/language-skills.png', color: this.colors[3]},
  ]

  ringClicked(ring: RingComponent): void{
    if (this.lastClicked===ring) return;
    if (this.lastClicked) {this.lastClicked.selected=false}
    this.center.title = ring.title;
    this.centerHijacked = true;
    this.lastClicked = ring;
  }

}