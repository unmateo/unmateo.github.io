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
    RingQuarterComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MaterialModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
