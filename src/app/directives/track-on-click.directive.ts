import { Directive, HostListener, Input } from '@angular/core';
import { AnalyticsService, AnalyticsEvent } from '../services/analytics.service';

@Directive({ selector: '[trackOnClick]' })
export class TrackOnClickDirective {

  @Input('trackOnClickCategory') category: string;
  @Input('trackOnClickAction') action: string;
  @Input('trackOnClickLabel') label: string;
  @Input('trackOnClickValue') value: number;

  constructor(private analytics: AnalyticsService){}

  @HostListener('click')
  onClick() {
    if (!this.category || !this.action || !this.label){
      console.error("missing parameters for TrackOnClickDirective", this);
      return
    }
    let event: AnalyticsEvent = {
      category: this.category,
      action: this.action,
      label: this.label,
    }
    if (this.value) { event.value = this.value};
    this.analytics.trackClickEvent(event);
  }

}
