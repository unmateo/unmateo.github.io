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


@NgModule({
  declarations: [
    AppComponent,
    MeComponent,
    HomeComponent,
    ContactComponent,
    ExperienceComponent,
    KnowledgeComponent,
    ToolbarComponent,
    JobComponent,
    RingComponent,
    RingQuarterComponent,
    MeCardComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MaterialModule,
    ServiceWorkerModule.register('ngsw-worker.js', { enabled: environment.production }),
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
