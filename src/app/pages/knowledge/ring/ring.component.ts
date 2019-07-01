import { Component, OnInit, Input, Output, HostListener, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-ring',
  templateUrl: './ring.component.html',
  styleUrls: ['./ring.component.scss']
})
export class RingComponent implements OnInit {
  
  @Input() colors: Array<string>;
  @Input() color: string;
  @Input() icon: string;
  @Input() title: string;
  @Input() selected:boolean = false;
  
  @Output() clickEvent =  new EventEmitter<RingComponent>();

  private originalIcon: string;
  private originalColors: Array<string>;
  

  ngOnInit() {

    this.originalIcon = this.icon;
    if (this.color){
      this.setColor(this.color)
    }
    this.originalColors = this.colors;
  }

  setColor(color?:string){
    if (color){
      this.color = color;
      this.colors = [color, color, color, color]
    } else {
      this.colors = this.originalColors;
    }
  }

  setIcon(icon?: string){
    this.icon = icon? icon:this.originalIcon;
  }

  @HostListener("click") onClick(){
    this.selected = true;
    this.clickEvent.emit(this);
  }

}
