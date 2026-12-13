const { AccessToken } = require('livekit-server-sdk');

exports.handler = async (event) => {
  const room = (event.queryStringParameters.room || '').replace(/[^a-z0-9-]/gi, '').slice(0, 40);
  const name = (event.queryStringParameters.name || 'Convidado').slice(0, 30);
  if (!room) return { statusCode: 400, body: JSON.stringify({ error: 'Sala inválida' }) };

  const at = new AccessToken(process.env.LIVEKIT_API_KEY, process.env.LIVEKIT_API_SECRET, {
    identity: name + '-' + Math.random().toString(36).slice(2, 7),
    name,
    ttl: '4h',
  });
  at.addGrant({ roomJoin: true, room, canPublish: true, canSubscribe: true });

  return {
    statusCode: 200,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token: await at.toJwt(), url: process.env.LIVEKIT_URL }),
  };
};
