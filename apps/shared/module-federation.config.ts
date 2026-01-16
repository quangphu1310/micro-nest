import { ModuleFederationConfig } from '@nx/module-federation';

const config: ModuleFederationConfig = {
    name: 'shared',
    exposes: {
        './SharedButtonComponent':
            'apps/shared/src/app/components/button.component.ts',
        './HeaderComponent':
            'apps/shared/src/app/components/header.component.ts',
        './FooterComponent':
            'apps/shared/src/app/components/footer.component.ts',
    },
};

export default config;
