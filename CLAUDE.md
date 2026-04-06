# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run build       # compile TypeScript to JS
npm run watch       # watch for changes and compile
npm run test        # run Jest tests
npx cdk synth       # synthesize CloudFormation template
npx cdk diff        # compare deployed stack with current state
npx cdk deploy      # deploy to AWS
```

Deploying requires passing context values:

```bash
npx cdk deploy \
  -c environment=dev \
  -c recipeAppGatewayTaskRoleArn=arn:aws:iam::ACCOUNT_ID:role/ROLE_NAME
```

## Architecture

This is an AWS CDK v2 TypeScript project that provisions a DynamoDB table for storing recipe app users.

**Entry point:** `bin/recipe-user-table-infra.ts` — reads two context values (`environment`, `recipeAppGatewayTaskRoleArn`) and instantiates the stack.

**Stack (`lib/recipe-user-table-infra-stack.ts`):**
- Creates a DynamoDB `TableV2` named `Users` with `userId` (String) as the partition key, on-demand billing, and `DESTROY` removal policy.
- Adds a GSI named `firebaseUidIndex` on `firebaseUid` (String) to support lookups by Firebase UID.
- Imports the ECS task role for the recipe app gateway (by ARN) and grants it read/write access to the table.

The `environment` context variable is appended to the logical ID of the table construct (e.g., `UsersTable-dev`) but the physical table name is always `Users`.