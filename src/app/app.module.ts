import { LikeComponent } from './components/like/like.component';
import { LikesComponent } from './pages/likes/likes.component';
import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MeComponent } from './pages/me/me.component';
import { HomeComponent } from './pages/home/home.component';
import { ContactComponent } from './components/contact/contact.component';
import { ExperienceComponent } from './pages/experience/experience.component';
import { KnowledgeComponent } from './pages/knowledge/knowledge.component';
import { ToolbarComponent } from './components/toolbar/toolbar.component';
import { MaterialModule } from './material.module';
import { JobComponent } from './pages/experience/job.component';
import { RingComponent } from './pages/knowledge/ring/ring.component';
import { RingQuarterComponent } from './pages/knowledge/ring/ring-quarter.component';
import { MeCardComponent } from './pages/me/me-card/me-card.component';
import { ServiceWorkerModule } from '@angular/service-worker';
import { environment } from '../environments/environment';

import { HAMMER_GESTURE_CONFIG, HammerGestureConfig } from '@angular/platform-browser';

import { TouchInput } from 'hammerjs';
import { KnowledgeDescription } from './pages/knowledge/description/description.component';
import { TrackOnClickDirective } from './directives/track-on-click.directive';



export class MyHammerConfig extends HammerGestureConfig {
  // allows vertical scroll
    overrides = <any> {
      'pinch': { enable: false },
      'rotate': { enable: false }
    }
    options = {
      cssProps: {userSelect: false},  // allows text selection 
      inputClass: TouchInput  // disables event capturing on non-touchable screens 
    }
}

@NgModule({
  declarations: [
    AppComponent,
    MeComponent,
    HomeComponent,
    LikesComponent,
    LikeComponent,
    ContactComponent,
    ExperienceComponent,
    KnowledgeComponent,
    ToolbarComponent,
    JobComponent,
    RingComponent,
    RingQuarterComponent,
    MeCardComponent,
    KnowledgeDescription,
    TrackOnClickDirective
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MaterialModule,
    ServiceWorkerModule.register('ngsw-worker.js', { enabled: environment.production }),
  ],
  providers: [{
    provide: HAMMER_GESTURE_CONFIG,
    useClass: MyHammerConfig}],
  bootstrap: [AppComponent]
})
export class AppModule { }
