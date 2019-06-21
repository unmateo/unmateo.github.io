import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-knowledge',
  templateUrl: './knowledge.component.html',
  styleUrls: ['./knowledge.component.scss']
})
export class KnowledgeComponent implements OnInit {
  categories: Array<string>;

  constructor() { 
    this.categories = [""]
  }

  ngOnInit() {

}
}