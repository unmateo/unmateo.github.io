import { Injectable } from '@angular/core';
declare var gtag: Function;


@Injectable({
  providedIn: 'root'
})
export class AnalyticsService {

  trackPageView(pageURL: string): void{
    gtag('config', 'UA-132402884-1', {'page_path': pageURL});
  }

  trackClickEvent(event: AnalyticsEvent) {
    gtag('event', event.action, {
      'event_category': event.category,
      'event_label': event.label,
      'value': event.value
    });
  }

}

export interface AnalyticsEvent {
  category: string;
  action: string;
  label: string;
  value?: number;
}
