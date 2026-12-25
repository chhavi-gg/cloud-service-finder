# Cloud Service Finder

![You type a need and see the service on AWS, Azure and Google Cloud](docs/cover.jpg)

**[Open the finder](https://chhavi-gg.github.io/cloud-service-finder/)**

Know S3 but need it on Azure? Type a service you know, or just what you want to do, and see the match on AWS, Azure and Google Cloud.

![The page, with a search box and coloured columns](docs/page.jpg)

- 42 common jobs, described in plain words
- Search by name ("Lambda"), by job ("cron") or by question ("where do I put photos")
- Link to a search: [`?q=login`](https://chhavi-gg.github.io/cloud-service-finder/?q=login)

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
