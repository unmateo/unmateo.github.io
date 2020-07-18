import { NgModule } from '@angular/core';

import { MatToolbarModule, MatCardModule, MatButtonModule } from '@angular/material';


const modules = [
  MatButtonModule,
  MatCardModule,
  MatToolbarModule,
]

@NgModule({
  imports: modules,
  exports: modules,
})
export class MaterialModule {}