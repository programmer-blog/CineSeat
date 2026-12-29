import { Type } from 'typebox';

export const citySchema = Type.Object({
  id: Type.String(),
  name: Type.String(),
});

export const listCitiesSchema = {
  tags: ['cities'],
  response: { 200: Type.Array(citySchema) },
};
