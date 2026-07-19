const consoleUrl = 'http://localhost:9001/api/v1'
const bucket = 'quinc-produits'

const loginRes = await fetch(`${consoleUrl}/login`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ accessKey: 'minio', secretKey: 'minio123' }),
  redirect: 'manual',
})
if (!loginRes.ok) throw new Error('Login failed: ' + (await loginRes.text()))
const setCookie = loginRes.headers.getSetCookie?.()?.[0] || loginRes.headers.get('set-cookie') || ''
const match = setCookie.match(/token=([^;]+)/)
if (!match) throw new Error('No token in Set-Cookie header')
const headers = { 'Content-Type': 'application/json', Cookie: `token=${match[1]}` }

const createRes = await fetch(`${consoleUrl}/buckets`, {
  method: 'POST',
  headers,
  body: JSON.stringify({ name: bucket, versioning: false, locking: false }),
})
if (createRes.ok) {
  console.log('✓ Bucket created:', bucket)
} else {
  const body = await createRes.text()
  if (body.includes('already exists')) {
    console.log('✓ Bucket already exists:', bucket)
  } else {
    throw new Error('Create bucket failed: ' + body)
  }
}

console.log('MinIO ready (presigned URLs used for public access)')
