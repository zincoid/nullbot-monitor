const fs = require('node:fs')
const path = require('node:path')

module.exports = {
  pluginOptions: {
    electronBuilder: {
      customFileProtocol: './',
      mainProcessFile: 'src/background.js',
      preload: 'src/preload.js',
      builderOptions: {
        appId: 'com.zincoid.nullbot.monitor',
        electronDist({ platformName, arch, version }) {
          if (platformName !== 'win32' || process.platform !== 'win32' || arch !== process.arch) return
          const dir = path.join(__dirname, 'node_modules', 'electron', 'dist')
          const installedVersion = path.join(dir, 'version')
          if (fs.existsSync(path.join(dir, 'electron.exe')) && fs.existsSync(installedVersion) &&
              fs.readFileSync(installedVersion, 'utf8').trim() === version) {
            return dir
          }
        },
      },
    },
  },
}
