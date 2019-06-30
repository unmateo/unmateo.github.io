import { Component, ViewChild } from '@angular/core';
import { RingComponent } from './ring/ring.component';

@Component({
  selector: 'app-knowledge',
  templateUrl: './knowledge.component.html',
  styleUrls: ['./knowledge.component.scss']
})
export class KnowledgeComponent {

  @ViewChild('center', {static:false})
  private center: RingComponent;
  centerHijacked : boolean = false

  colors = ["4CC790","eb992e","b24cc7","2e90eb"]

  ringClicked(ring: RingComponent): void{
    this.center.setColor(ring.color)
    this.center.setIcon(ring.icon);
    this.centerHijacked = true;
  }

  centerClicked(): void{
    this.center.setIcon();
    this.center.setColor();
    this.centerHijacked = false;
  }

}