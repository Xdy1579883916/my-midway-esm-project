import { Bootstrap } from '@midwayjs/bootstrap';
await Bootstrap.run();

console.log(`midway run at http://localhost:${process.env.MIDWAY_HTTP_PORT}`)
