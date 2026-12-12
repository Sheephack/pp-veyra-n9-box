const fs = require('node:fs');
const path = require('node:path');
const sass = require('sass');
const webpack = require('webpack');

const assets = path.join(__dirname, 'docs', 'assets');
const { css } = sass.compile(path.join(__dirname, 'src', 'style.scss'), {
  style: 'expanded',
  silenceDeprecations: ['import']
});

const compiler = webpack({
  mode: 'production',
  context: __dirname,
  entry: './src/index.js',
  output: { path: path.join(assets, 'js'), filename: 'bundle.js' },
  devtool: false
});

compiler.run((error, stats) => {
  compiler.close((closeError) => {
    if (error || closeError || stats.hasErrors()) {
      console.error(error || closeError || stats.toString({ all: false, errors: true }));
      process.exitCode = 1;
      return;
    }
    if (stats.hasWarnings()) console.warn(stats.toString({ all: false, warnings: true }));
    fs.mkdirSync(path.join(assets, 'css'), { recursive: true });
    fs.writeFileSync(path.join(assets, 'css', 'style.css'), css + '\n');
    console.log('Built docs/assets/css/style.css and docs/assets/js/bundle.js');
  });
});
