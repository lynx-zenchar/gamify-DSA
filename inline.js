import fs from 'node:fs'
const asset = (ext) =>
  fs.readFileSync(
    'dist/assets/' + fs.readdirSync('dist/assets').find((f) => f.endsWith(ext)),
    'utf8',
  )
fs.writeFileSync(
  'dist/DSA Addiction.html',
  fs
    .readFileSync('dist/index.html', 'utf8')
    .replace(
      /<script.*?<\/script>/,
      () =>
        '<script defer type="module">' +
        asset('.js').replaceAll('</script', '<\\/script') +
        '</script>',
    )
    .replace(/<link.*?>/, () => '<style>' + asset('.css') + '</style>'),
)
