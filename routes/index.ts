import fp from 'fastify-plugin';
import rootRoutes from './root';
import versionRoutes from './auth';
import provisionRoutes from './provision';

export const RootRoutes = fp(rootRoutes, { dependencies: ['pg-connector'] });
export const VersionRoutes = fp(versionRoutes, { dependencies: ['pg-connector'] });

export const ProvisionRoutes = fp(provisionRoutes, { dependencies: ['pg-connector'] });