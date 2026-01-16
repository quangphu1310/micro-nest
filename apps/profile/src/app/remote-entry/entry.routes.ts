import { Route } from '@angular/router';
import { ProfilePageComponent } from '../pages/profile-page.component';
import { ProfileLayoutComponent } from '../components/profile-layout.component';

export const remoteRoutes: Route[] = [
    {
        path: '',
        component: ProfileLayoutComponent,
        children: [{ path: '', component: ProfilePageComponent }],
    },
];
