const post = {
    blocks: [
        { type: "p", text: "A pipeline answers one question on every change: can we ship this? The tool matters less than the order of the steps." },
        { type: "flow", caption: "Build once and promote that same artifact. Rebuilding for production means shipping something you never tested.", steps: [
            ["Push"],
            ["Lint and test", "fails in minutes"],
            ["Build once", "tag with the commit"],
            ["Staging", "automatic"],
            ["Production", "approved, same build"],
        ] },

        { type: "h2", text: "GitHub Actions" },
        { type: "code", lang: "yaml", code: `name: CI

on:
  pull_request:
  push:
    branches: [main]

permissions:
  contents: read

concurrency:
  group: ci-\${{ github.ref }}
  cancel-in-progress: \${{ github.event_name == 'pull_request' }}

jobs:
  test:
    runs-on: ubuntu-latest
    timeout-minutes: 15
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm test

  deploy:
    needs: test
    if: github.ref == 'refs/heads/main' && github.event_name == 'push'
    runs-on: ubuntu-latest
    environment: production
    steps:
      - uses: actions/checkout@v4
      - run: ./deploy.sh
        env:
          DEPLOY_TOKEN: \${{ secrets.DEPLOY_TOKEN }}` },
        { type: "p", text: "The production environment can require a person to approve. The concurrency block cancels old runs when you push again to a pull request, but never cancels a deploy halfway." },

        { type: "h2", text: "The same in Jenkins" },
        { type: "code", lang: "groovy", code: `pipeline {
    agent { docker { image 'node:22' } }
    options {
        timeout(time: 15, unit: 'MINUTES')
        disableConcurrentBuilds()
    }
    stages {
        stage('Test') {
            steps {
                sh 'npm ci'
                sh 'npm run lint'
                sh 'npm test'
            }
        }
        stage('Deploy') {
            when { branch 'main' }
            steps {
                withCredentials([string(credentialsId: 'deploy-token', variable: 'DEPLOY_TOKEN')]) {
                    sh './deploy.sh'
                }
            }
        }
    }
    post {
        failure { echo 'Build failed. Notify the team here.' }
    }
}` },
        { type: "p", text: "Use single quotes around sh commands that read secrets. With double quotes, Groovy inserts the secret into the command text, where it can leak." },

        { type: "h2", text: "Protect your secrets" },
        { type: "ul", items: [
            ["Give the smallest permissions", "start read-only and add what a job needs."],
            ["Prefer short-lived cloud logins", "OpenID Connect replaces stored AWS or GCP keys."],
            ["Pin third-party actions to a commit", "a tag can be moved to different code later."],
            ["Never run code from forks with secrets available", "be very careful with pull_request_target."],
        ] },

        { type: "h2", text: "Keep it fast" },
        { type: "ul", items: [
            ["Put quick checks first", "lint before long tests."],
            ["Cache dependencies", "keyed by the lock file."],
            ["Split slow tests", "run them in parallel jobs."],
            ["Fix flaky tests or remove them", "a pipeline people rerun until it passes protects nothing."],
        ] },

        { type: "h2", text: "Which one?" },
        { type: "table", head: ["", "GitHub Actions", "Jenkins"], rows: [
            ["Servers to maintain", "None, unless you host runners", "Yours, including plugin updates"],
            ["Setup", "One file in the repository", "Server, agents and plugins"],
            ["Private networks", "Needs self-hosted runners", "Natural fit"],
            ["Fits", "Code already on GitHub", "Strict on-premises needs, existing pipelines"],
        ] },
    ],
};

export default post;
