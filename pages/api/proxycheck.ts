import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const ip =
    req.headers['x-forwarded-for']?.toString().split(',')[0] ||
    req.socket?.remoteAddress ||
    '8.8.8.8'; // fallback para dev

  const apiKey = '9u79a6-1z4r8n-266574-40fg2u'; // 🔒 substitua por sua chave real do ProxyCheck.io
  const endpoint = `https://proxycheck.io/v2/${ip}?key=${apiKey}&vpn=1&asn=1`;

  try {
    const response = await fetch(endpoint);
    const data = await response.json();
    const isProxy = data[ip]?.proxy === 'yes';

    res.status(200).json({ allowed: !isProxy });
  } catch (error) {
    console.error('ProxyCheck error:', error);
    res.status(500).json({ allowed: true }); // se der erro, não bloqueia ninguém
  }
}
