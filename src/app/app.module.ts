import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { OneComponent } from './shared/components/one/one.component';
import { PostCardComponent } from './shared/components/post-card/post-card.component';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import { PostDashboardComponent } from './shared/components/post-dashboard/post-dashboard.component';

@NgModule({
  declarations: [
    AppComponent,
    OneComponent,
    PostCardComponent,
    PostDashboardComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatCardModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
