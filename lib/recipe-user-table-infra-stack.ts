import * as cdk from 'aws-cdk-lib/core';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as iam from 'aws-cdk-lib/aws-iam';
import { Construct } from 'constructs';

interface RecipeUserTableInfraStackProps extends cdk.StackProps {
    environment: string;
    recipeAppGatewayTaskRoleArn: string;
}

export class RecipeUserTableInfraStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props: RecipeUserTableInfraStackProps) {
    super(scope, id, props);

    const { environment, recipeAppGatewayTaskRoleArn } = props;

    const usersTable = new dynamodb.TableV2(this, `UsersTable-${environment}`, {
      partitionKey: {
        name: 'userId',
        type: dynamodb.AttributeType.STRING,
      },
      billing: dynamodb.Billing.onDemand(),
      removalPolicy: cdk.RemovalPolicy.DESTROY,
      tableName: 'Users',
    });

    usersTable.addGlobalSecondaryIndex({
      indexName: 'firebaseUidIndex',
      partitionKey: {
        name: 'firebaseUid',
        type: dynamodb.AttributeType.STRING,
      }
    });

    const recipeAppGatewayTaskRole = iam.Role.fromRoleArn(
      this,
      'RecipeAppGatewayTaskRole',
      recipeAppGatewayTaskRoleArn,
    );

    usersTable.grantReadWriteData(recipeAppGatewayTaskRole);
  }
}
