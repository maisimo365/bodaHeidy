import { type ClientSchema, a, defineData } from "@aws-amplify/backend";

const schema = a.schema({
  Invitado: a
    .model({
      nombre: a.string().required(),
      slug: a.string().required(),
      pases: a.integer().default(1),
      asistencia: a.enum(["PENDIENTE", "CONFIRMADO", "RECHAZADO"]),
      mensaje: a.string(),
    })
    .authorization((allow) => [allow.publicApiKey()]),
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: "apiKey",
    apiKeyAuthorizationMode: {
      expiresInDays: 365,
    },
  },
});
