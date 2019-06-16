import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { MeComponent } from './pages/me/me.component';
import { HomeComponent } from './pages/home/home.component';
import { ExperienceComponent } from './pages/experience/experience.component';
import { KnowledgeComponent } from './pages/knowledge/knowledge.component';

const routes: Routes = [
  { path: '', component: HomeComponent},
  { path: 'me', component: MeComponent},
  { path: 'experience', component: ExperienceComponent},
  { path: 'knowledge', component: KnowledgeComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
