# Bayes Lab

Adjust a base rate and a test’s accuracy to see which positive results are expected to be correct.

[Open the web app](https://surfingcoder.com/apps/bayes-lab/)

![The app running with its sample input](docs/demo.webp)

## Run locally

Serve the repository with Python 3, then open http://127.0.0.1:8000/ in a current browser.

```sh
python serve.py
```

Start with the provided example. Adjust the controls and select **Update** to recompute. Sliders refresh the result as you move them.

## Method

Bayes’ rule divides the probability of having the condition and receiving a given result by the probability of receiving that result. The lab shows both positive and negative posteriors. The simulated population uses a fixed seed so runs are reproducible.

## Verify

Run `node --test check.mjs` with Node.js 22 or newer. The check runs the app’s mathematical regression cases without a browser.

## Repeated positives · posterior probability

Compare one through eight positive results assuming conditional independence and unchanged test rates. Impossible evidence is explicitly marked.

Run `node --test insight.test.mjs` for additional checks.

![Example of the new controls](docs/study.webp)
