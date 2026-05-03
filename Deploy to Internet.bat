@echo off
TITLE Smart Farming Assistant - Deploy to Internet
cls
echo ============================================================
echo        SMART FARMING ASSISTANT - DEPLOY TO INTERNET
echo ============================================================
echo.
echo  This will upload your app to the internet FOR FREE!
echo  Anyone in the world can then open it on their phone.
echo.
echo  STEPS:
echo  1. It will ask for your EMAIL (first time only)
echo  2. It will ask for a PASSWORD (create one on the spot)
echo  3. Press ENTER to accept the auto-generated website name
echo     OR type your own like:  my-smart-farmer.surge.sh
echo.
echo  Your app will be LIVE at:  https://YOUR-NAME.surge.sh
echo.
echo ============================================================
echo.
pause

echo.
echo Deploying now...
echo.
npx surge .

echo.
echo ============================================================
echo  DONE! Copy the link above and share it with anyone!
echo  They can open it on any phone, anywhere in the world!
echo ============================================================
echo.
pause
