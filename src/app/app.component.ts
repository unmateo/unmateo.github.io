import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { AnalyticsService } from './services/analytics.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'unmateo';

  constructor(private router: Router, private analytics: AnalyticsService){
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        analytics.trackPageView(event.urlAfterRedirects);
      }
    });
  }


  onSwipe(evt: any) {
    const direction = Math.abs(evt.deltaX) > 40 ? (evt.deltaX > 0 ? -1 : 1): 0;
    if (!direction){console.log("nope");return};
    this.navigate(direction);
}

  navigate(direction:number){
    let currentRoute = this.router.url.replace("/","");
    const maxRouteIndex = this.router.config.length - 2;
    for (let i = 0; i <= maxRouteIndex ; i++) {
      let path = this.router.config[i].path;
      if (path != currentRoute) continue;
      let next = i+direction;
      if (next > maxRouteIndex) next=0;
      if (next < 0) next=maxRouteIndex;
      this.router.navigate([this.router.config[next].path]);
    }
  }
}
