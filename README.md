# Cloud Service Finder

![You type a need and see the service on AWS, Azure and Google Cloud](docs/cover.jpg)

**[Open the finder](https://chhavi-gg.github.io/cloud-service-finder/)**

| Before you start | |
| --- | --- |
| **Who it's for** | Anyone who meets a cloud word and wonders what it means. No code needed |
| **Know first** | Nothing |
| **Why it matters** | The three big clouds sell similar things under very different names |
| **At the end** | You can find the matching service on AWS, Azure and Google Cloud in seconds |
| **Time and cost** | 2 minutes, free |

Know S3 but need it on Azure? Type a service you know, or just what you want to do, and see the match on AWS, Azure and Google Cloud.

![The page, with a search box and coloured columns](docs/page.jpg)

- 42 common jobs, described in plain words
- Search by name ("Lambda"), by job ("cron") or by question ("where do I put photos")
- Link to a search: [`?q=login`](https://chhavi-gg.github.io/cloud-service-finder/?q=login)

## Three ideas to try

- **Easy:** Look up five words from a job advert.
- **Medium:** Pick an app you use, guess which services it needs, and find them on all three clouds.
- **Harder:** Add a missing service to the list and send it in.

## Where this is used at work

Architects, support teams and sales people compare clouds all the time, above all when a company moves from one to another.

## Next step

Build something with what you found in [the cloud path](https://github.com/chhavi-gg/cloud-learning-path), or see how close the clouds are in [One App, Three Clouds](https://github.com/chhavi-gg/one-app-three-clouds).

## Where the names come from

[Google's comparison of the three clouds](https://docs.cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison), checked on 25 December 2026. Cloud companies rename things often, so open an issue if one has changed.

Services that do the same job are close, not identical. Read the official page before you choose.

## Add a service

Add a block to [services.json](services.json). `words` holds extra words people might search for:

```json
{
  "group": "Store files",
  "job": "Files, photos, videos and backups",
  "aws": ["Amazon S3"],
  "azure": ["Azure Blob Storage"],
  "google": ["Cloud Storage"],
  "words": "bucket object upload images"
}
```

## Run it yourself

```bash
python -m http.server
```

Open http://localhost:8000. To check your changes, run `node --test`.

[MIT licence](LICENSE)
