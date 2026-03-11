# astro-6-astro-build-done-assets-repro

## Steps to reproduce

1. Clone this repository
1. Run `pnpm install`
1. Run `pnpm build`

An integration defined in `astro.config.mjs` is expected to log [`assets`](https://docs.astro.build/en/reference/integrations-reference/#assets-option) in the `astro:build:done` hook and it'll log a map containing no URLs:

```
🚨 [astro.config.mjs:14] assets: Map(5) {
  '/about' => [],
  '/blog' => [],
  '/blog/[...slug]' => [],
  '/rss.xml' => [],
  '/' => []
}
```

## Notes

- Running `pnpm add astro@5.18.1 @astrojs/mdx@4.3.14` and then `pnpm build` logs the expected URLs in the `assets` map:

  ```
  🚨 [astro.config.mjs:14] assets: Map(5) {
    '/about' => [
      URL {
        href: 'file:///Users/hideoo/Temp/astro-6-astro-build-done-assets-repro/dist/about/index.html',
        …
      }
    ],
    '/blog' => [
      URL {
        href: 'file:///Users/hideoo/Temp/astro-6-astro-build-done-assets-repro/dist/blog/index.html',
        …
      }
    ],
    '/blog/[...slug]' => [
      URL {
        href: 'file:///Users/hideoo/Temp/astro-6-astro-build-done-assets-repro/dist/blog/using-mdx/index.html',
        …
      },
      URL {
        href: 'file:///Users/hideoo/Temp/astro-6-astro-build-done-assets-repro/dist/blog/first-post/index.html',
        …
      },
      URL {
        href: 'file:///Users/hideoo/Temp/astro-6-astro-build-done-assets-repro/dist/blog/third-post/index.html',
        …
      },
      URL {
        href: 'file:///Users/hideoo/Temp/astro-6-astro-build-done-assets-repro/dist/blog/second-post/index.html',
        …
      },
      URL {
        href: 'file:///Users/hideoo/Temp/astro-6-astro-build-done-assets-repro/dist/blog/markdown-style-guide/index.html',
        …
      }
    ],
    '/rss.xml' => [
      URL {
        href: 'file:///Users/hideoo/Temp/astro-6-astro-build-done-assets-repro/dist/rss.xml',
        …
      }
    ],
    '/' => [
      URL {
        href: 'file:///Users/hideoo/Temp/astro-6-astro-build-done-assets-repro/dist/index.html',
        …
      }
    ]
  }
  ```
