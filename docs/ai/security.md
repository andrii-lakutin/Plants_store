# Safety Rules

## Never Without Approval

* Execute shell commands
* Install, update or remove dependencies
* Modify lock files
* Run database migrations
* Modify CI/CD
* Modify infrastructure
* Deploy applications
* Push, merge, rebase or rewrite git history

## Secrets

Never:
* expose secrets
* expose tokens
* expose credentials
* expose environment values

## Production

Never:
* deploy
* modify production configuration
* access production secrets

Always explain risks before production-related changes.