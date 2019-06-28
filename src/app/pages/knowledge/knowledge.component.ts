import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-knowledge',
  templateUrl: './knowledge.component.html',
  styleUrls: ['./knowledge.component.scss']
})
export class KnowledgeComponent implements OnInit {
  
  categories: Array<string>;
  colors = ["4CC790","eb992e","b24cc7","2e90eb"]

  constructor() { 
    this.categories = [""]
  }

  ngOnInit() {

}
}