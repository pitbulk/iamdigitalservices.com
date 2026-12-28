// Matomo Warehouse Export: the systems it can export to, for the product page and for the page that
// shows each connection working (/products/matomo-warehouse-export/in-action/).
//
// `video` is the ID of the YouTube video (playlist "Matomo Export Warehouse"; the one of the base plugin is public, the others are unlisted). Without one,
// the connection is listed under "More connections". `included` means that the base plugin has it built in;
// the others are connector plugins that need the base plugin.

export const WAREHOUSE_SLUG = 'matomo-warehouse-export';
export const WAREHOUSE_DEMO = `/products/${WAREHOUSE_SLUG}/in-action/`;

export const warehouseBase = {
  name: 'Warehouse Export',
  video: 'OI0qP7CxnJU',
  text: [
    'The base plugin chooses the websites, tables and columns, reads each finished day from Matomo and keeps the copy up to date. It has one page in the Matomo administration, the same for every connection, and several connections can work at the same time, each with its own websites.',
    'It exports days that change later again, passes on deletions made with the GDPR tools of Matomo, and can compare the exported data with Matomo.',
  ],
};

export const connections = [
  /* ---------------------------------------------------- databases and warehouses */
  { id: 'postgresql', name: 'PostgreSQL', group: 'warehouse', included: true, video: 'q_MHcn7_XY4', text: 'Tables in PostgreSQL 13 or later, on your own server or at a cloud provider. Built into the base plugin.' },
  { id: 'mysql', name: 'MySQL and MariaDB', group: 'warehouse', included: true, video: '1NrriXFOaYI', text: 'Tables in MySQL 8 or MariaDB 10.6 or later. Built into the base plugin.' },
  { id: 'snowflake', name: 'Snowflake', group: 'warehouse', video: 'kmAlAs35LI4', text: 'Tables in Snowflake. Matomo signs in with a key pair, and the warehouse sleeps when there is nothing to load.' },
  { id: 'bigquery', name: 'Google BigQuery', group: 'warehouse', video: 'nBt4RZS3d1s', text: 'Partitioned tables in BigQuery, written by a service account that has rights on one dataset only.' },
  { id: 'biglake', name: 'Google BigLake', group: 'warehouse', video: 'pVsvl7AbSug', text: 'Apache Iceberg tables that BigQuery manages, with their files in your own bucket, where Spark and other engines can read them. Part of the plugin for Google.' },
  { id: 'databricks', name: 'Databricks', group: 'warehouse', video: 'hNLK021nZo4', text: 'Delta tables in Unity Catalog, loaded through a SQL warehouse.' },
  { id: 'clickhouse', name: 'ClickHouse', group: 'warehouse', video: 'xe7-p1rmsgo', text: 'Tables in ClickHouse, on your own server or in ClickHouse Cloud.' },
  /* ---------------------------------------------------- files */
  { id: 'azure', name: 'Microsoft Azure', group: 'lake', video: 'OS7KOyk7YU4', text: 'Files, as JSON or Parquet, in Azure Blob Storage or Data Lake Storage Gen2, and tables in Azure Synapse Analytics, with one plugin.' },
  { id: 's3', name: 'Amazon S3', group: 'lake', video: '', text: 'Files, as JSON or Parquet, in Amazon S3 or a compatible storage such as MinIO, Wasabi or Backblaze B2.' },
  { id: 'r2', name: 'Cloudflare R2', group: 'lake', video: 'SmsU7anvXtw', text: 'Files, as JSON or Parquet, in Cloudflare R2, with a token that works for one bucket only. Part of the plugin for Amazon S3.' },
  { id: 'gcs', name: 'Google Cloud Storage', group: 'lake', video: 'pVsvl7AbSug', text: 'Files, as JSON or Parquet, in a bucket of Google Cloud, with the same service account as BigQuery. Part of the plugin for Google.' },
  /* ---------------------------------------------------- pipelines */
  { id: 'kafka', name: 'Apache Kafka', group: 'pipeline', video: 'j85pNzQ4uS0', text: 'Messages in Kafka topics, one topic per table: Confluent Cloud, Aiven, Amazon MSK, Redpanda or your own brokers.' },
  { id: 'airbyte', name: 'Airbyte', group: 'pipeline', video: 'tEwCfen2VVE', text: 'A source for Airbyte, which then copies the raw data to any of its destinations.' },
  { id: 'fivetran', name: 'Fivetran', group: 'pipeline', video: '', text: 'A connector for Fivetran that delivers raw data, not only reports, to any of its destinations.' },
  { id: 'rig', name: 'Rig', group: 'pipeline', video: '', text: 'Starts a workflow in Rig when a new day is ready in your warehouse, and describes the tables to its data agents.' },
  /* ---------------------------------------------------- reports */
  { id: 'powerbi', name: 'Microsoft Power BI', group: 'report', video: 'WtKkTCBcNXo', text: 'Power BI reads the raw data from Matomo, and your reports are refreshed as soon as a new day is ready.' },
  { id: 'tableau', name: 'Tableau', group: 'report', video: 'S8tp8iAuzgM', text: 'Published data sources in Tableau Cloud or Tableau Server, replaced in one step when new data arrives.' },
  { id: 'datastudio', name: 'Google Data Studio', group: 'report', included: true, video: 'VD0jO8DRzsw', text: 'Data Studio, called Looker Studio before, opens the exported tables with its own connectors for BigQuery, PostgreSQL and MySQL. No extra plugin is needed.' },
];

export const connectionGroups = {
  warehouse: 'Databases and data warehouses',
  lake: 'Cloud storage and data lakes',
  pipeline: 'Streams and pipelines',
  report: 'Reports and dashboards',
};
