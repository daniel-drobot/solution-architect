# Icons and images

Never guess an icon name. Names are often irregular: AWS Lambda is `aws-aws-lambda`, and Azure Container Apps is `azure-container-apps-environments`. Take the name from the tables below, or look it up.

## Cloud and technology icons: theSVG

One pinned package covers AWS, Azure, Google Cloud, and thousands of product logos, all in full color:

```text
https://cdn.jsdelivr.net/npm/@thesvg/static@4.1.9/dist/svg/<name>/default.svg
```

Search all names and titles:

```bash
curl -s 'https://thesvg.org/api/registry.json' | grep -oiE '"slug":"[^"]*","title":"[^"]*front door[^"]*"'
```

If a search finds nothing, try a shorter word, then request the likely name directly. The search can also list icons newer than the pinned version, so request the final URL once before using it:

```bash
curl -s -o /dev/null -w '%{http_code}\n' 'https://cdn.jsdelivr.net/npm/@thesvg/static@4.1.9/dist/svg/azure-key-vaults/default.svg'
```

### AWS

Services start with `aws-`, resources inside a service with `aws-res-`, and boundary icons with `aws-group-`.

| Area        | Names                                                                                                                                                                                                                        |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Compute     | `aws-amazon-ec2` `aws-aws-lambda` `aws-aws-fargate` `aws-amazon-elastic-container-service` `aws-amazon-elastic-kubernetes-service`                                                                                           |
| Data        | `aws-amazon-simple-storage-service` `aws-amazon-rds` `aws-amazon-aurora` `aws-amazon-dynamodb` `aws-amazon-elasticache` `aws-amazon-redshift` `aws-amazon-opensearch-service` `aws-aws-glue` `aws-amazon-athena`             |
| Integration | `aws-amazon-simple-queue-service` `aws-amazon-simple-notification-service` `aws-amazon-eventbridge` `aws-aws-step-functions` `aws-amazon-kinesis` `aws-amazon-managed-streaming-for-apache-kafka` `aws-amazon-api-gateway`   |
| Network     | `aws-amazon-cloudfront` `aws-amazon-route-53` `aws-elastic-load-balancing` `aws-amazon-virtual-private-cloud`                                                                                                                |
| Security    | `aws-amazon-cognito` `aws-aws-identity-and-access-management` `aws-aws-secrets-manager` `aws-aws-key-management-service` `aws-aws-waf`                                                                                       |
| AI and ops  | `aws-amazon-bedrock` `aws-amazon-sagemaker-ai` `aws-amazon-cloudwatch`                                                                                                                                                       |
| Boundaries  | `aws-group-aws-cloud` `aws-group-aws-account` `aws-group-region` `aws-group-virtual-private-cloud-vpc` `aws-group-public-subnet` `aws-group-private-subnet` `aws-group-auto-scaling-group` `aws-group-corporate-data-center` |

### Azure

| Area        | Names                                                                                                                                                                                                                                |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Compute     | `azure-app-services` `azure-function-apps` `azure-kubernetes-services` `azure-container-apps-environments` `azure-container-instances` `azure-container-registries` `azure-virtual-machine`                                          |
| Data        | `azure-storage-accounts` `azure-azure-sql` `azure-sql-database` `azure-azure-cosmos-db` `azure-azure-database-postgresql-server` `azure-cache-redis` `azure-azure-synapse-analytics` `azure-data-factories` `azure-azure-databricks` |
| Integration | `azure-azure-service-bus` `azure-event-hubs` `azure-event-grid-topics` `azure-logic-apps` `azure-api-management-services`                                                                                                            |
| Network     | `azure-front-door-and-cdn-profiles` `azure-application-gateways` `azure-load-balancers` `azure-virtual-networks` `azure-dns-zones`                                                                                                   |
| Security    | `azure-key-vaults` `azure-managed-identities` `azure-entra-id-protection`                                                                                                                                                            |
| AI and ops  | `azure-azure-openai` `azure-ai-foundry` `azure-cognitive-search` `azure-monitor` `azure-application-insights` `azure-log-analytics-workspaces` `azure-azure-devops`                                                                  |

### Google Cloud

| Area        | Names                                                                                                                                                               |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Compute     | `gcp-compute-engine` `gcp-cloud-run` `gcp-cloud-functions` `gcp-google-kubernetes-engine` `gcp-app-engine`                                                          |
| Data        | `gcp-cloud-storage` `gcp-cloud-sql` `gcp-alloydb` `gcp-cloud-spanner` `gcp-firestore` `gcp-bigtable` `gcp-memorystore` `gcp-bigquery` `gcp-dataflow` `gcp-dataproc` |
| Integration | `gcp-pubsub` `gcp-eventarc` `gcp-workflows` `gcp-cloud-composer` `gcp-cloud-api-gateway` `gcp-apigee-api-platform`                                                  |
| Network     | `gcp-cloud-load-balancing` `gcp-cloud-cdn` `gcp-cloud-dns` `gcp-cloud-armor` `gcp-virtual-private-cloud`                                                            |
| Security    | `gcp-identity-and-access-management` `gcp-secret-manager` `gcp-key-management-service`                                                                              |
| AI and ops  | `gcp-vertexai` `gcp-cloud-monitoring` `gcp-cloud-logging` `gcp-artifact-registry` `gcp-cloud-build`                                                                 |

### Technologies and vendors

`microsoft-azure` `amazon-web-services` `google-cloud` `docker` `kubernetes` `terraform` `github` `gitlab` `postgresql` `mysql` `mongodb` `redis` `elasticsearch` `apache-kafka` `rabbitmq` `nginx` `snowflake` `databricks` `react` `nextdotjs` `angular` `vuedotjs` `typescript` `python` `dotnet` `java` `go` `rust` `nodedotjs` `php` `swift` `kotlin` `spring` `django` `laravel` `fastapi` `graphql` `mariadb` `oracle` `microsoft-sql-server` `apache-cassandra` `clickhouse` `neo4j` `minio` `grafana` `prometheus` `opentelemetry` `datadog` `new-relic` `splunk` `sentry` `elastic` `jenkins` `argo` `helm` `istio` `envoy` `traefik` `vault` `keycloak` `cloudflare` `vercel` `firebase` `supabase` `jira` `confluence` `microsoft-teams` `salesforce` `sap` `twilio` `stripe` `auth0` `okta` `slack` `openai` `anthropic` `claude`

## Any other icon: Iconify

Iconify serves more than 200 icon sets from one address, as plain SVG images:

```text
https://api.iconify.design/<set>/<name>.svg
https://api.iconify.design/lucide/server.svg?color=%230f766e
```

`color` works only for single-color sets, and `#` must be written as `%23`. Search across all sets, or within one:

```bash
curl -s 'https://api.iconify.design/search?query=load+balancer&limit=32'
curl -s 'https://api.iconify.design/search?query=database&prefix=lucide&limit=32'
```

| Set                                                | Contents                                                                 | Color  |
| -------------------------------------------------- | ------------------------------------------------------------------------ | ------ |
| `lucide` `tabler` `ph` `material-symbols` `carbon` | Interface icons: users, servers, databases, arrows, documents            | single |
| `k8s`                                              | Kubernetes resources: `pod` `deployment` `service` `ingress` `namespace` | full   |
| `gcp`                                              | Google Cloud products                                                    | full   |
| `logos` `devicon`                                  | Technology logos, including common AWS services                          | full   |
| `skill-icons`                                      | Technology logos on rounded tiles, `-light` and `-dark`                  | full   |
| `simple-icons`                                     | More than 3,000 brand marks                                              | single |
| `circle-flags`                                     | Round country flags                                                      | full   |
| `fluent-emoji-flat`                                | Emoji as flat illustrations                                              | full   |

## Other sources

| Need                         | URL pattern                                                                                                 |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Brand mark in a chosen color | `https://cdn.simpleicons.org/redis/FF4438`                                                                  |
| AI vendor and model logos    | `https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/claude-color.svg`                     |
| Kubernetes, with labels      | `https://cdn.jsdelivr.net/gh/kubernetes/community@main/icons/svg/resources/labeled/pod.svg` (not versioned) |
| Country flags                | `https://cdn.jsdelivr.net/npm/flag-icons@7.10.0/flags/4x3/de.svg`                                           |
| Emoji                        | `https://cdn.jsdelivr.net/gh/jdecked/twemoji@17.0.3/assets/svg/1f680.svg` (Unicode code point)              |
| Generated avatars            | `https://api.dicebear.com/9.x/notionists/svg?seed=persona-1`                                                |
| Placeholder image            | `https://placehold.co/600x400/svg`                                                                          |
| Sample photo                 | `https://picsum.photos/id/10/800/400`                                                                       |

## Icon fonts

Load the stylesheet, then use the class. Interface sets inherit the text color and size.

| Set              | Stylesheet                                                                                                       | Example                                                  |
| ---------------- | ---------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| Phosphor         | `https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.2/src/duotone/style.css`                                   | `<i class="ph-duotone ph-database"></i>`                 |
| Tabler           | `https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@3.62.0/dist/tabler-icons.min.css`                            | `<i class="ti ti-server"></i>`                           |
| Bootstrap Icons  | `https://cdn.jsdelivr.net/npm/bootstrap-icons@1.13.2/font/bootstrap-icons.min.css`                               | `<i class="bi bi-hdd-stack"></i>`                        |
| Font Awesome     | `https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@7.3.1/css/all.min.css`                               | `<i class="fa-solid fa-server"></i>`                     |
| Remix Icon       | `https://cdn.jsdelivr.net/npm/remixicon@4.9.1/fonts/remixicon.css`                                               | `<i class="ri-server-line"></i>`                         |
| Material Symbols | `https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@24,400,0,0&display=block` | `<span class="material-symbols-rounded">database</span>` |
| Devicon          | `https://cdn.jsdelivr.net/npm/devicon@2.18.0/devicon.min.css`                                                    | `<i class="devicon-postgresql-plain colored"></i>`       |

## Terms of use

- Vendor icons may be used in architecture diagrams and documentation. Do not crop, rotate, flip, distort, or recolor them, and do not use them to represent another product.
- The CDN packages above are community copies of the official files. For contractual or branded material, take the icons from the vendor: [Azure](https://learn.microsoft.com/en-us/azure/architecture/icons/), [AWS](https://aws.amazon.com/architecture/icons/), [Google Cloud](https://cloud.google.com/icons).
- Logos remain trademarks of their owners. Licenses differ by set, so check the source before publishing anything outside the organization.
