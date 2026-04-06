#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib/core';
import { RecipeUserTableInfraStack } from '../lib/recipe-user-table-infra-stack';

const app = new cdk.App();

// Can add more envs in the future, default to dev if not provided
const environment = app.node.tryGetContext('environment') || 'dev';

const recipeAppGatewayTaskRoleArn = app.node.getContext('recipeAppGatewayTaskRoleArn');

new RecipeUserTableInfraStack(app, 'RecipeUserTableInfraStack', {
  environment,
  recipeAppGatewayTaskRoleArn,
});
