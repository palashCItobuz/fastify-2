import Fastify from "fastify";
import envsPlugin from './config/envs';
import db from './db';
import { RootRoutes, VersionRoutes, ProvisionRoutes } from './routes';
import errorHandler from './utils/errorHandler';

const app = Fastify({ logger: true });
app.register(envsPlugin);
app.register(db);
app.register(RootRoutes);
app.register(VersionRoutes);
app.register(ProvisionRoutes);
app.register(errorHandler);
app.ready((err) => {
  if (err) throw err;
  app.listen({ port: parseInt(process.env.APP_PORT!) }, (err, address) => {
    if (err) {
      console.error(err);
      process.exit(1);
    }
    console.log(`🚀 Server is live at ${address} 🔗`);
  });
});