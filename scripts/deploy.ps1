param(
    [string]$ResourceGroup,
    [string]$Location,
    [string]$AppName,
    [string]$Environment
)

$ErrorActionPreference = "Stop"

Write-Host "=== Yes4Fashion - Static Website Deployment ===" -ForegroundColor Cyan
Write-Host ""

# Load configuration from config.env
$configFile = Join-Path $PSScriptRoot "config.env"
if (!(Test-Path $configFile)) {
    Write-Error "Config file not found: $configFile`nPlease create config.env from config.env.template"
    exit 1
}

Write-Host "Loading configuration from config.env..." -ForegroundColor Yellow
$config = @{}
Get-Content $configFile | ForEach-Object {
    if ($_ -match '^\s*([^#][^=]+)=(.+)$') {
        $config[$matches[1].Trim()] = $matches[2].Trim()
    }
}

# Override with script parameters if provided
if ($PSBoundParameters.ContainsKey('ResourceGroup')) { $config['RESOURCE_GROUP'] = $ResourceGroup }
if ($PSBoundParameters.ContainsKey('Location')) { $config['LOCATION'] = $Location }
if ($PSBoundParameters.ContainsKey('AppName')) { $config['APP_NAME'] = $AppName }
if ($PSBoundParameters.ContainsKey('Environment')) { $config['ENVIRONMENT'] = $Environment }

$ResourceGroup = $config['RESOURCE_GROUP']
$Location = $config['LOCATION']
$AppName = $config['APP_NAME']
$Environment = $config['ENVIRONMENT']

Write-Host "Configuration loaded:" -ForegroundColor Green
Write-Host "  Resource Group: $ResourceGroup"
Write-Host "  Location: $Location"
Write-Host "  App Name: $AppName"
Write-Host "  Environment: $Environment"
Write-Host ""

# Step 1: Create Resource Group
Write-Host "=== STEP 1: Create Resource Group ===" -ForegroundColor Green
az group create --name $ResourceGroup --location $Location

# Step 2: Deploy Infrastructure
Write-Host ""
Write-Host "=== STEP 2: Deploy Infrastructure ===" -ForegroundColor Green
$deploymentName = "yes4fashion-deploy-$(Get-Date -Format 'yyyyMMdd-HHmm')"
$infraDeployment = az deployment group create `
    --name $deploymentName `
    --resource-group $ResourceGroup `
    --template-file "../infra/main.bicep" `
    --parameters `
        appName=$AppName `
        environment=$Environment `
        location=$Location `
    --mode Incremental `
    --output json | ConvertFrom-Json

if (!$infraDeployment -or $infraDeployment.properties.provisioningState -ne "Succeeded") {
    Write-Error "Infrastructure deployment failed. Please check the errors above."
    exit 1
}

$storageAccountName = $infraDeployment.properties.outputs.storageAccountName.value
$staticWebsiteUrl = $infraDeployment.properties.outputs.staticWebsiteUrl.value

Write-Host ""
Write-Host "Infrastructure Deployed:" -ForegroundColor Green
Write-Host "  Storage Account: $storageAccountName"
Write-Host "  Website URL: $staticWebsiteUrl"

# Step 3: Build Frontend
Write-Host ""
Write-Host "=== STEP 3: Build Frontend ===" -ForegroundColor Green
Push-Location "../frontend"

npm install
npm run build

Pop-Location

# Step 4: Enable Static Website & Upload
Write-Host ""
Write-Host "=== STEP 4: Deploy to Azure Storage ===" -ForegroundColor Green
$storageKey = (az storage account keys list --resource-group $ResourceGroup --account-name $storageAccountName --query '[0].value' --output tsv)
az storage blob service-properties update --account-name $storageAccountName --account-key "$storageKey" --static-website --index-document "index.html" --404-document "index.html"
az storage blob upload-batch --account-name $storageAccountName --account-key "$storageKey" --destination "`$web" --source "../frontend/dist" --overwrite

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "Deployment Complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Access your website at: $staticWebsiteUrl" -ForegroundColor Cyan
