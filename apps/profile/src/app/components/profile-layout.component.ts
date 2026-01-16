import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from 'shared/HeaderComponent';
import { FooterComponent } from 'shared/FooterComponent';

@Component({
    selector: 'app-profile-layout',
    standalone: true,
    imports: [CommonModule, RouterModule, HeaderComponent, FooterComponent],
    templateUrl: './profile-layout.component.html',
})
export class ProfileLayoutComponent {}
