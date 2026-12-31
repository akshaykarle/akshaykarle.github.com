import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';

const pages = [...readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(
  ([, address]) => new URL(address).pathname,
);
const example = 'http://localhost:4322/blog/2027/01/01/interactive-example/';

// Addresses that other sites, feed readers and search engines already use
const existingAddresses = [
  '/',
  '/about/',
  '/linux/2014/09/07/inheriting-signals/',
  '/blog/2014/09/17/rails-caching-with-nginx/',
  '/blog/2016/04/20/container-camp-sf-2016/',
  '/feed.xml',
  '/sitemap.xml',
  '/robots.txt',
  '/googleec38992cef8082df.html',
  '/assets/2014-09-17-rails-caching/etag-request-header.png',
  '/assets/2014-09-17-rails-caching/etag-response-header.png',
  '/assets/2014-09-17-rails-caching/weak-etag-request-header.png',
  '/assets/2014-09-17-rails-caching/weak-etag-response-header.png',
  '/assets/2016-04-20-container-camp-sf-2016/cni-vs-cnm.jpg',
  '/assets/2016-04-20-container-camp-sf-2016/docker-in-prod.jpg',
  '/assets/2016-04-20-container-camp-sf-2016/intro-to-kubernetes.jpg',
];

// Keep the tests off the real visitor counter, and working when it is down
test.beforeEach(async ({ page }) => {
  await page.route('https://gc.zgo.at/**', (route) =>
    route.fulfill({ contentType: 'text/javascript', body: '' }),
  );
});

for (const address of existingAddresses) {
  test(`${address} still exists`, async ({ request }) => {
    expect((await request.get(address)).status()).toBe(200);
  });
}

for (const address of pages) {
  test(`${address} loads with its link preview`, async ({ page, request }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => {
      // The site has no favicon, and browsers report that as an error
      if (message.type() === 'error' && !message.location().url.endsWith('/favicon.ico')) {
        errors.push(message.text());
      }
    });

    await page.goto(address);
    await expect(page.locator('h1')).toHaveCount(1);
    const content = (selector: string) => page.locator(selector).getAttribute('content');
    expect(await content('meta[name="description"]')).toBeTruthy();
    expect(await content('meta[property="og:title"]')).toBe(await page.title());
    expect(await content('meta[property="og:url"]')).toBe(
      `https://akshaykarle.github.io${address}`,
    );

    const image = new URL((await content('meta[property="og:image"]'))!);
    expect((await request.get(image.pathname)).status()).toBe(200);

    expect(errors).toEqual([]);
  });
}

for (const address of [...pages, example]) {
  test(`${address} fits every screen width`, async ({ page }) => {
    await page.goto(address);
    // From the smallest phones to large monitors
    for (const width of [320, 360, 430, 600, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 800 });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, `wider than a ${width}px screen`).toBeLessThanOrEqual(0);
    }
  });
}

for (const colorScheme of ['light', 'dark'] as const) {
  test.describe(`${colorScheme} theme`, () => {
    test.use({ colorScheme });

    for (const address of [...pages, example]) {
      test(`${address} is accessible`, async ({ page }) => {
        await page.goto(address);
        await expect(page.locator('html')).toHaveAttribute('data-theme', colorScheme);
        const { violations } = await new AxeBuilder({ page }).analyze();
        expect(violations).toEqual([]);
      });
    }
  });
}

test('visits are counted and Google can verify the site', async ({ page }) => {
  const counter = page.waitForRequest('https://gc.zgo.at/count.js');
  await page.goto('/');
  await counter;
  await expect(page.locator('script[data-goatcounter]')).toHaveAttribute(
    'data-goatcounter',
    'https://akshaykarle.goatcounter.com/count',
  );
  await expect(page.locator('meta[name="google-site-verification"]')).toHaveAttribute(
    'content',
    /.+/,
  );
});

test('the theme switch works and is remembered', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await page.getByRole('button', { name: 'Dark theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.goto('/about/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.getByRole('button', { name: 'Dark theme' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
});

test('interactive pieces work', async ({ page }) => {
  await page.goto(example);
  await page.getByRole('button', { name: 'Count up' }).click();
  await expect(page.getByRole('status')).toHaveText('4');
});

test('drafts are not published', async ({ request }) => {
  expect((await request.get(new URL(example).pathname)).status()).toBe(404);
  expect(await (await request.get('/feed.xml')).text()).not.toContain('interactive-example');
  expect(await (await request.get('/sitemap.xml')).text()).not.toContain('interactive-example');
});
