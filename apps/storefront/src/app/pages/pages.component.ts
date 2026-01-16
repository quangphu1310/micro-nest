import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from 'shared/HeaderComponent';
import { FooterComponent } from 'shared/FooterComponent';

@Component({
    selector: 'mfe-storefront-pages',
    imports: [CommonModule, RouterOutlet, HeaderComponent, FooterComponent],
    templateUrl: './pages.component.html',
    styleUrl: './pages.component.css',
})
export class PagesComponent {}
