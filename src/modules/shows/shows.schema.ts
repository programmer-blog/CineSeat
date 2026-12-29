import { Type } from 'typebox';
import { ID_PATTERN } from '../../shared/constants/id.js';

export const showSchema = Type.Object({
  id: Type.String(),
  cinemaId: Type.String(),
  movieTitle: Type.String(),
  startsAt: Type.String({ format: 'date-time' }),
  price: Type.Number(),
});

export const listShowsSchema = {
  tags: ['shows'],
  params: Type.Object({ cinemaId: Type.String({ pattern: ID_PATTERN }) }),
  querystring: Type.Object({
    date: Type.Optional(Type.String({ format: 'date', description: 'YYYY-MM-DD, in UTC' })),
  }),
  response: { 200: Type.Array(showSchema) },
};
