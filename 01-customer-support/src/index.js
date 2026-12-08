import { makeSupportApi, PATH } from "./api.js";
import { draftReply } from "./model.js";

const port = Number(process.env.PORT) || 3001;

makeSupportApi(draftReply).listen(port, () => {
  console.log(`Support API ready on http://localhost:${port}${PATH}`);
});
