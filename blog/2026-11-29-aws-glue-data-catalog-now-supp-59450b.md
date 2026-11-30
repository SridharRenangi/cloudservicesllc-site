---
title: "AWS Glue Data Catalog now supports built-in lineage for data and AI assets"
date: "2026-11-29"
---

# AWS Glue Data Catalog now supports built-in lineage for data and AI assets

<p>AWS Glue Data Catalog (GDC) now captures lineage for your data and AI assets automatically, helping you to see how data moves through your pipelines and understand how datasets and models depend on each other. With this capability, you can evaluate data dependencies to make changes without disrupting production applications, troubleshoot pipeline issues, and trace models back to their training data.</p> 
<p>Lineage is now built into the catalog and on by default for Amazon SageMaker AI and supported versions of Amazon EMR and AWS Glue. When a job runs, GDC records what the job read and produced, down to the column, as OpenLineage events in the catalog. The catalog combines these records into a dependency graph for your account, which you can explore in the AWS Glue console or retrieve through the GDC APIs. This means you can check what a change affects before making it and trace any result back to its source. You can also enable read-only catalog system tables for lineage to analyze pipeline history and trace data provenance using SQL with Iceberg-compatible analytics engines such as DuckDB and Amazon Athena.</p> 
<p>This capability is available in all AWS Regions where AWS Glue Data Catalog is available. To learn more, see the <a href="https://docs.aws.amazon.com/glue/latest/dg/catalog-lineage-what-is.html"><b>AWS Glue User Guide</b></a>. To get started, use the AWS Management Console, AWS CLI, or AWS SDKs.&nbsp;</p>

[Read original post](https://aws.amazon.com/about-aws/whats-new/2026/11/aws-glue-data-catalog-lineage/)