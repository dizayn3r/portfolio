const post = {
    blocks: [
        { type: "p", text: "Clicking in the AWS console works once. The second environment is when you notice that nobody remembers what was clicked. Terraform puts it in files that you can review, repeat and roll back." },

        { type: "h2", text: "How Terraform thinks" },
        { type: "flow", caption: "Always read the plan. The words \"must be replaced\" on a database mean that it will be deleted.", steps: [
            ["Code", "what you want"],
            ["State", "what Terraform created"],
            ["Plan", "the difference"],
            ["Review", "a person reads it"],
            ["Apply", "make the changes"],
        ] },

        { type: "h2", text: "A first resource" },
        { type: "code", lang: "hcl", code: `terraform {
  required_version = ">= 1.10"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }

  backend "s3" {
    bucket       = "example-terraform-state"
    key          = "tasks/production.tfstate"
    region       = "ap-south-1"
    encrypt      = true
    use_lockfile = true # two people can't apply at the same time
  }
}

provider "aws" {
  region = "ap-south-1"

  default_tags {
    tags = {
      Project   = "tasks"
      ManagedBy = "terraform"
    }
  }
}

resource "aws_s3_bucket" "uploads" {
  bucket = "example-tasks-uploads"

  lifecycle {
    prevent_destroy = true
  }
}

resource "aws_s3_bucket_public_access_block" "uploads" {
  bucket                  = aws_s3_bucket.uploads.id
  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

resource "aws_s3_bucket_versioning" "uploads" {
  bucket = aws_s3_bucket.uploads.id

  versioning_configuration {
    status = "Enabled"
  }
}` },

        { type: "h2", text: "Look after the state" },
        { type: "ul", items: [
            ["Store it remotely", "a state file on one laptop will be lost or out of date."],
            ["Treat it as a secret", "it can contain passwords in plain text."],
            ["One state per environment", "a mistake in staging can't then touch production."],
            ["Don't change things by hand", "the next plan will try to undo it. Run a plan regularly to find differences."],
        ] },

        { type: "h2", text: "AWS: the pieces most apps use" },
        { type: "table", head: ["Need", "Service"], rows: [
            ["Run containers", "ECS with Fargate, or EKS"],
            ["Run a virtual machine", "EC2"],
            ["Run small functions", "Lambda"],
            ["Store files", "S3"],
            ["Managed SQL database", "RDS"],
            ["Queue", "SQS"],
            ["Passwords and keys", "Secrets Manager or Parameter Store"],
            ["Logs and alarms", "CloudWatch"],
        ] },

        { type: "h2", text: "Do these on day one" },
        { type: "ul", items: [
            ["Protect the root user", "turn on multi-factor login, then stop using it."],
            ["Use roles, not access keys", "long-lived keys are what leaks."],
            ["Set a budget alert", "before you create anything."],
            ["Keep databases private", "in a private subnet, reachable only from your app."],
            ["Give each app the smallest permissions", "name exact actions and resources instead of using a star."],
        ] },

        { type: "h2", text: "Grow into modules" },
        { type: "p", text: "Start with one flat folder. When you copy the same group of resources a second time, turn it into a module. Modules made too early are harder to change than repeated code." },
    ],
};

export default post;
