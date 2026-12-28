system = input().strip()
shell = input().strip()

if system == "windows" and shell == "powershell":
    print(".venv\\Scripts\\Activate.ps1")
elif system == "windows":
    print(".venv\\Scripts\\activate.bat")
else:
    print("source .venv/bin/activate")
