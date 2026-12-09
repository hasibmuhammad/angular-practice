import { Component } from '@angular/core';
import { NgxSonnerToaster } from 'ngx-sonner';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgxSonnerToaster, RouterOutlet],
  templateUrl: './app.html',
})
export class App {}
