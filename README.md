# apigee-digital-bank-pipeline

## How to run actions

Use the following tags in the commit message to run specific jobs:

- [apickli] - to run Apickli tests on a proxy
- [aas] - to run the AAS Security Profile report (google-default profile) on a proxy via API call
- [apihub api] - to create a new API in API Hub via API call
- [apihub spec] - to create a new version for a given API Hub API resource and add a specification to it via API call
- [portal] - to update a specification of an API Product in an existing Integrated Developer Portal via API call

To run a sample of all commands, commit like this:
git commit -m "[apickli] [aas] [portal] [apihub spec]"

## Repository layout

- apiproxy: Proxy code deployed by Github actions via Maven Plugin
- Config: Target server used by proxy, deployed by Github Actions via Maven Plugin
- OAS: Specification of API Product pushed to Integrated Developer Portal via API call
- test/aas: Configuration to beautify AAS security profile result
- test/features: Apickli test configurations for the proxy
- test/github/workflows/main_sa_key.yml: Alternative Github action running with a Service Account Key, instead of Worload Identity Federation
- test/spectral: Spectral configuration
