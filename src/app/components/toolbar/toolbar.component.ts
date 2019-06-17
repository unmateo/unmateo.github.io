import { Component, OnInit } from '@angular/core';
import { Router, Route } from '@angular/router';


@Component({
  selector: 'app-toolbar',
  templateUrl: './toolbar.component.html',
  styleUrls: ['./toolbar.component.scss']
})

export class ToolbarComponent implements OnInit {
  navLinks: Array<Route>;

  constructor(private router: Router) { }

  ngOnInit() {
    console.log(this.router.config);
    this.navLinks = Object.assign([],this.router.config);
    this.navLinks.pop(); // saco la ruta default
  }

}
