import type { Model } from 'mongoose';

import Email, { IEmail } from './Email/model';

export type Models = {
  Email: Model<IEmail, {}, {}, {}>;
};

const models: Models = {
  Email,
};

export default models;
