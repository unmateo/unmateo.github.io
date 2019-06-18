import { Component, OnInit, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-me',
  templateUrl: './me.component.html',
  styleUrls: ['./me.component.scss']
})
export class MeComponent implements OnInit, AfterViewInit {

  hobbies = ["bike", "boat", "book", "forest", "music", "travel"]
  constructor() {}

  ngOnInit() {

  }

  ngAfterViewInit(): void {
    var parent = document.getElementsByClassName("container")[0];
    var divs = parent.children;
    var frag = document.createDocumentFragment();
    while (divs.length) {
      frag.appendChild(divs[Math.floor(Math.random() * divs.length)]);
    }
    parent.appendChild(frag);
  }
}

