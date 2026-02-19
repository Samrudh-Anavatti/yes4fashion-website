param location string = resourceGroup().location
param appName string = 'yes4fashion'
param environment string = 'prod'

var uniqueSuffix = uniqueString(resourceGroup().id)
var storageName = 'web${replace(appName, '-', '')}${environment}${uniqueSuffix}'

resource storageAccount 'Microsoft.Storage/storageAccounts@2023-01-01' = {
  name: take(storageName, 24)
  location: location
  sku: {
    name: 'Standard_LRS'
  }
  kind: 'StorageV2'
  properties: {
    accessTier: 'Hot'
    allowBlobPublicAccess: true
    minimumTlsVersion: 'TLS1_2'
  }
}

resource blobService 'Microsoft.Storage/storageAccounts/blobServices@2023-01-01' = {
  parent: storageAccount
  name: 'default'
}

output storageAccountName string = storageAccount.name
output staticWebsiteUrl string = replace(storageAccount.properties.primaryEndpoints.web, '/', '')
