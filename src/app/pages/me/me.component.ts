import { Component, OnInit, AfterViewInit } from '@angular/core';
import { MeCardComponent } from './me-card/me-card.component';

@Component({
  selector: 'app-me',
  templateUrl: './me.component.html',
  styleUrls: ['./me.component.scss']
})
export class MeComponent implements OnInit, AfterViewInit {

  hobbies = ["bike", "boat", "book", "forest", "mateo"]
  lastCard: string;

  constructor() {}

  ngOnInit() {
  }
  

  ngAfterViewInit(): void {
    this.shuffleItems();
}
  shuffleItems():void {
    var parent = document.getElementsByClassName("container")[0];
    var divs = parent.children;
    var frag = document.createDocumentFragment();
    while (divs.length) {
      frag.appendChild(divs[Math.floor(Math.random() * divs.length)]);
    }
    parent.appendChild(frag);
  }

  verify(card: MeCardComponent): void{
    if (!this.lastCard){
      this.lastCard = card.name;
      console.log("no lastCard");
      return
    }
    if (card.name == this.lastCard){
      console.log("well done!");
      this.lastCard = undefined;
      return
    } else{
      console.log("nope");
      card.flip();
    }
  }
}