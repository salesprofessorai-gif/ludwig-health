import {Config} from '@remotion/cli/config';

Config.setEntryPoint('./src/index.ts');
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(92);
// Cloud container: use the pre-installed Chromium
if (process.env.REMOTION_CHROMIUM) Config.setBrowserExecutable(process.env.REMOTION_CHROMIUM);
