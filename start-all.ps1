param(
    [int]$WaitSeconds = 60
)

function Wait-ForUrl {
    param($Url, $TimeoutSec = 30)
    $end = (Get-Date).AddSeconds($TimeoutSec)
    while ((Get-Date) -lt $end) {
        try {
            $r = Invoke-WebRequest -Uri $Url -UseBasicParsing -TimeoutSec 3 -ErrorAction Stop
            return $true
        } catch {
            Start-Sleep -Seconds 1
        }
    }
    return $false
}

Write-Output "Building backend..."
Push-Location "$PSScriptRoot\backend" | Out-Null
dotnet build -c Release
Pop-Location | Out-Null

Write-Output "Building frontend (production)..."
Push-Location "$PSScriptRoot\frontend" | Out-Null
if (-not (Test-Path node_modules)) { npm install }
npm run build -- --configuration production
Pop-Location | Out-Null

Write-Output "Starting backend in new terminal..."
$backendCmd = "cd '$PSScriptRoot\\backend'; dotnet run --urls 'http://localhost:5253'"
Start-Process powershell -ArgumentList "-NoExit","-Command","$backendCmd"

Write-Output "Starting frontend dev server (ng serve --open) in new terminal..."
$frontendCmd = "cd '$PSScriptRoot\\frontend'; npm start -- --open"
Start-Process powershell -ArgumentList "-NoExit","-Command","$frontendCmd"

Write-Output "Waiting for backend to respond on http://localhost:5253/ ..."
if (Wait-ForUrl "http://localhost:5253/" -TimeoutSec $WaitSeconds) {
    Write-Output "Backend is up. Opening Swagger UI..."
    Start-Process "http://localhost:5253/swagger"
} else {
    Write-Output "Timed out waiting for backend (after $WaitSeconds seconds). Check backend logs in the opened terminal."
}

Write-Output "Done. Frontend and backend terminals should be open." 
