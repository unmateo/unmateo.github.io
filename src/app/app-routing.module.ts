import { LikesComponent } from './pages/likes/likes.component';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { MeComponent } from './pages/me/me.component';
import { HomeComponent } from './pages/home/home.component';
import { ExperienceComponent } from './pages/experience/experience.component';
import { KnowledgeComponent } from './pages/knowledge/knowledge.component';

const routes: Routes = [
  { path: 'home', component: HomeComponent, data: { label: 'Home'}},
  { path: 'me', component: MeComponent, data: { label: 'Me'}},
  { path: 'experience', component: ExperienceComponent, data: { label: 'Experience'}},
  { path: 'knowledge', component: KnowledgeComponent, data: { label: 'Knowledge'}},
  { path: 'likes', component: LikesComponent, data: { label: 'Likes'}},
  { path: '', redirectTo: 'home', pathMatch: 'full'},
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {useHash: true})],
  exports: [RouterModule]
})
export class AppRoutingModule { }
