# Isolated RHTFLOW TEST

Website: https://rhtflow-staging.github.io/

GitHub Pages source: GitHub Actions. Only this repository may deploy this workflow. The build remains pinned to the previously approved TEST source commit and uses the existing TEST database. A build-time origin guard disables configuration on any other host. The guard prevents accidental misdeployment; browser same-origin isolation and backend authorization provide the security boundaries. Never configure a production database or service-role key here.

Cutover: enable GitHub Actions and Pages, verify deployment and auth, update only TEST redirect URLs and Edge Functions, then retire the previous TEST deployment. Keep the productive website and database unchanged.
