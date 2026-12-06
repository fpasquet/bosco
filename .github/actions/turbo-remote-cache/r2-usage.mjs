// Usage R2 de tout le compte (l'offre gratuite vaut pour le compte, pas pour un bucket) sur les 31 derniers jours,
// comparé à l'offre gratuite : une période de facturation dure au plus 31 jours, donc tant que cette fenêtre reste sous
// le seuil, la période en cours aussi. Code de sortie 0 seulement si l'usage est lu et sous le seuil : au moindre doute,
// le job garde le cache de GitHub Actions, et R2 ne coûte rien.
const { ACCOUNT_ID, ANALYTICS_TOKEN } = process.env;
const RATIO = Number(process.env.USAGE_RATIO ?? '0.8');

// Offre gratuite mensuelle de R2 (https://developers.cloudflare.com/r2/pricing/) ; le Go compté en 10^9 octets, le plus
// petit des deux, par prudence
const FREE = { classA: 1_000_000, classB: 10_000_000, storageBytes: 10e9 };
// Opérations non facturées, et opérations de classe B ; toute autre opération compte en classe A, la plus chère
const FREE_OPERATIONS = new Set(['AbortMultipartUpload', 'DeleteBucket', 'DeleteObject', 'DeleteObjects']);
const CLASS_B = new Set(['GetObject', 'HeadBucket', 'HeadObject']);

const QUERY = `query ($account: string!, $start: Time!, $end: Time!) {
  viewer {
    accounts(filter: { accountTag: $account }) {
      operations: r2OperationsAdaptiveGroups(limit: 10000, filter: { datetime_geq: $start, datetime_leq: $end }) {
        sum { requests }
        dimensions { actionType }
      }
      storage: r2StorageAdaptiveGroups(limit: 10000, filter: { datetime_geq: $start, datetime_leq: $end }) {
        max { payloadSize metadataSize }
        dimensions { bucketName }
      }
    }
  }
}`;

function fail(message) {
  console.log(`::warning::${message}: Turborepo keeps the GitHub Actions cache`);
  process.exit(1);
}

if (!ACCOUNT_ID || !ANALYTICS_TOKEN) fail('No Cloudflare analytics token to check the R2 usage');

// 31 jours moins une minute : l'API refuse une fenêtre plus longue que 31 jours, et la marge du seuil couvre la minute
const end = new Date();
const start = new Date(end.getTime() - (31 * 24 * 60 - 1) * 60 * 1000);
let body;
try {
  const response = await fetch('https://api.cloudflare.com/client/v4/graphql', {
    method: 'POST',
    headers: { Authorization: `Bearer ${ANALYTICS_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      query: QUERY,
      variables: { account: ACCOUNT_ID, start: start.toISOString(), end: end.toISOString() },
    }),
    signal: AbortSignal.timeout(15_000),
  });
  body = await response.json();
} catch (error) {
  fail(`The R2 usage could not be read (${error instanceof Error ? error.message : String(error)})`);
}
const account = body?.data?.viewer?.accounts?.[0];
if (body?.errors?.length || !account) {
  fail(`The R2 usage could not be read (${body?.errors?.[0]?.message ?? 'no account in the answer'})`);
}

let classA = 0;
let classB = 0;
for (const { sum, dimensions } of account.operations ?? []) {
  if (FREE_OPERATIONS.has(dimensions.actionType)) continue;
  if (CLASS_B.has(dimensions.actionType)) classB += sum.requests;
  else classA += sum.requests;
}
// Le plus haut volume de chaque bucket sur la fenêtre : il majore son volume moyen, celui que R2 facture
const storageBytes = (account.storage ?? []).reduce((total, { max }) => total + max.payloadSize + max.metadataSize, 0);

const usage = [
  ['Class A operations', classA, FREE.classA],
  ['Class B operations', classB, FREE.classB],
  ['Storage (bytes)', storageBytes, FREE.storageBytes],
];
for (const [name, used, free] of usage)
  console.log(`${name}: ${used} of ${free} (${((used / free) * 100).toFixed(1)} %)`);
const over = usage.filter(([, used, free]) => used >= free * RATIO).map(([name]) => name);
if (over.length) fail(`R2 usage over ${RATIO * 100} % of the free tier (${over.join(', ')})`);
