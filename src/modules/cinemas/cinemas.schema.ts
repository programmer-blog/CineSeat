import { Type } from 'typebox';
import { ID_PATTERN } from '../../shared/constants/id.js';

export const cinemaSchema = Type.Object({
  id: Type.String(),
  cityId: Type.String(),
  name: Type.String(),
  address: Type.String(),
});

export const listCinemasSchema = {
  tags: ['cinemas'],
  params: Type.Object({ cityId: Type.String({ pattern: ID_PATTERN }) }),
  response: { 200: Type.Array(cinemaSchema) },
};
