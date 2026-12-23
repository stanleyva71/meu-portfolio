// GitHub Pages serves the repository root without running Node.
import { cp, rm } from 'node:fs/promises'

await rm('static', { recursive: true, force: true })
for (const path of ['index.html', 'static', 'assets', 'sv.svg', 'licenses']) {
  await cp('dist/' + path, path, { recursive: true })
}
