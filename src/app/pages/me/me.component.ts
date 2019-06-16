import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-me',
  templateUrl: './me.component.html',
  styleUrls: ['./me.component.scss']
})
export class MeComponent implements OnInit {
  hobbies = ["bike","boat","book","forest","music","travel"]
  constructor() { }

  ngOnInit() {
  }

}
