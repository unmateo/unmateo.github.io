import { Component, OnInit, Input, Output, HostListener, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-me-card',
  templateUrl: './me-card.component.html',
  styleUrls: ['../me.component.scss']
})

export class MeCardComponent implements OnInit {
  @Input() name:string;
  @Output() event =  new EventEmitter<MeCardComponent>();

  clicked: boolean = false;

  constructor() {}

  ngOnInit() {

  }

  @HostListener("click") onClick(){
    this.clicked = !this.clicked;
    this.event.emit(this);
  }

  flip(){
    console.log(this);
  }
}

