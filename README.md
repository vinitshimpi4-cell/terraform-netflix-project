# Streamflix landing page on S3 (Terraform)

A Netflix-style landing page (pure HTML/CSS/JS, no external assets) hosted
with S3 static website hosting, deployed by Terraform.

## Deploy

```bash
cp terraform.tfvars.example terraform.tfvars   # set a unique bucket_name
aws configure                                   # or export AWS_PROFILE
terraform init
terraform plan
terraform apply
```

The `website_url` output is your live page (HTTP). Edit anything in
`website/` and run `terraform apply` again to update it.

## Destroy

```bash
terraform destroy
```

## Notes
- S3 website endpoints are HTTP only. For HTTPS + custom domain, put
  CloudFront in front of the bucket (use Origin Access Control and
  turn the public access block back on).
- "Streamflix" is a placeholder brand; change it in `website/index.html`.
- Bucket names must be globally unique.
