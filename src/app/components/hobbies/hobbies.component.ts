import { Component } from '@angular/core';
import { MeCardComponent } from './me-card/me-card.component';


@Component({
    selector: 'app-hobbies',
    templateUrl: './hobbies.component.html',
    styleUrls: ['./hobbies.component.scss']
})
export class HobbiesComponent {

    hobbies = ["bike", "boat", "book", "forest","music","travel","vegan","coding"];
    lastCard: string;
  
    constructor() {
      this.shuffle(this.hobbies);
    }
  
    shuffle(a: Array<string>){
        var j, x, i;
        for (i = a.length - 1; i > 0; i--) {
            j = Math.floor(Math.random() * (i + 1));
            x = a[i];
            a[i] = a[j];
            a[j] = x;
        }
        return a;
    }
  
  
    verify(card: MeCardComponent): void{
      if (!this.lastCard){
        this.lastCard = card.name;
        return
      }
      if (card.name == this.lastCard){
        this.lastCard = undefined;
        return
      } else{
        card.flip();
      }
    }
}
