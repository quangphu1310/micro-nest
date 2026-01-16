import { ModuleFederationConfig } from '@nx/module-federation';

const config: ModuleFederationConfig = {
    name: 'profile',
    remotes: [['shared', 'http://localhost:4206/remoteEntry.mjs']],
    exposes: {
        './Routes': 'apps/profile/src/app/remote-entry/entry.routes.ts',
        './ProfilePage': 'apps/profile/src/app/pages/profile-page.component.ts',
    },
};

/**
 * Nx requires a default export of the config to allow correct resolution of the module federation graph.
 **/
export default config;
