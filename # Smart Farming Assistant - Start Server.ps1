# Smart Farming Assistant - Start Server Script

Write-Host "Starting Smart Farming Assistant..." -ForegroundColor Green

$port = 8000
$url = "http://localhost:$port"

if (Get-Command "python" -ErrorAction SilentlyContinue) {
    Write-Host "Using Python to start server on $url"
    Start-Process $url
    python -m http.server $port
} elseif (Get-Command "py" -ErrorAction SilentlyContinue) {
    Write-Host "Using Python (py) to start server on $url"
    Start-Process $url
    py -m http.server $port
} elseif (Get-Command "npx" -ErrorAction SilentlyContinue) {
    Write-Host "Using Node.js (npx) to start server on $url"
    Start-Process $url
    npx -y serve -p $port .
} else {
    Write-Host "Error: Neither Python nor Node.js found." -ForegroundColor Red
    Write-Host "Please install one of them to run this app, or use VS Code Live Server."
    pause
}
