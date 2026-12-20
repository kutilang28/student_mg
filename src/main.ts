import 'dotenv/config';
import { createNestApp } from './app.setup.js';

async function bootstrap() {
  const app = await createNestApp();
  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
