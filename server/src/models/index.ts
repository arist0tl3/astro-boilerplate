import type { Model } from 'mongoose';

import AuthToken, { IAuthToken } from './AuthToken/model';
import Email, { IEmail } from './Email/model';

export type Models = {
  AuthToken: Model<IAuthToken, {}, {}, {}>;
  Email: Model<IEmail, {}, {}, {}>;
};

const models: Models = {
  AuthToken,
  Email,
};

export default models;
