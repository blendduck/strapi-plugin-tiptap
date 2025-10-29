import type { ConfigBundle } from '@strapi/pack-up';
import path from 'path'
import cssInjectedByJsPlugin from 'vite-plugin-css-injected-by-js';

interface Options {
  cwd: string;
  bundles: ConfigBundle[];
}

export function resolveConfig(opts: Options) {
  const { cwd, bundles } = opts;


  return {
    unstable_viteConfig: {

      build: {
        rollupOptions: {

          onwarn(warning, warn) {
            warn(warning)
          },
        },
        commonjsOptions: {
          include: [/node_modules/, `${cwd}/**/*`],
          extensions: ['.js', '.jsx', '.cjs'],
        },
      },
      resolve: {
        alias: {
          '@': path.resolve(cwd, 'admin/src'),
        },
      },
      plugins: [cssInjectedByJsPlugin() as any],
    },
    bundles,
    dist: './dist',
    /**
     * ignore the exports map of a plugin, because we're streamlining the
     * process and ensuring the server package and admin package are built
     * with the correct runtime and their individual tsconfigs
     */
    exports: {},
  };
}
