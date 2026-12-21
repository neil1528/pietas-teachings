// Natural Earth land outlines, projected once so visitors need no mapping SDK.
import fs from 'node:fs'
import { geoPath, geoEquirectangular } from 'd3-geo'
import { feature } from 'topojson-client'
import atlas from 'world-atlas/countries-110m.json' with { type: 'json' }
const path = geoPath(
  geoEquirectangular()
    .translate([500, 250])
    .scale(500 / Math.PI),
).digits(1)
const outlines = feature(atlas, atlas.objects.countries)
  .features.filter((c) => c.id !== '010')
  .map((c) => '<path d="' + path(c) + '"/>')
fs.writeFileSync(
  'public/world.svg',
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 435" fill="#b2c3b4" stroke="#f8f5ed" stroke-width=".6">' +
    outlines.join('') +
    '</svg>',
)
