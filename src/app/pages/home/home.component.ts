import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  age:number;

  constructor() { 
    this.age = this.calculateAge(new Date(1992,9,24))
  }

  ngOnInit() {
  }

  private calculateAge(birthday: Date) { // birthday is a date
    var ageDifMs = Date.now() - birthday.getTime();
    var ageDate = new Date(ageDifMs);
    return Math.abs(ageDate.getUTCFullYear() - 1970);
}

download() {
  let downloadEvent = {
    hitType: 'event',
    eventCategory: 'Download',
    eventAction: 'resume',
  };
  (<any>window).ga('send', downloadEvent);
}

}
