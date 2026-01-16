import {
    AfterViewInit,
    Component,
    CUSTOM_ELEMENTS_SCHEMA,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { loadRemoteModule } from '@nx/react/mf';
import { setRemoteDefinition } from '@nx/react/mf';

setRemoteDefinition('cart', 'http://localhost:4204/remoteEntry.js');

@Component({
    selector: 'mfe-shared-header',
    imports: [CommonModule, RouterModule],
    standalone: true,
    templateUrl: './header.component.html',
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class HeaderComponent implements AfterViewInit {
    async ngAfterViewInit(): Promise<void> {
        // await import('cart/CartButton');
        await loadRemoteModule('cart', './CartButton');
    }
}
