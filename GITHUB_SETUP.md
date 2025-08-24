# 🚀 GitHub Setup Commands

# After creating your GitHub repository, run these commands:

cd "d:\aOS Global Buildathon\TerraTrust"

# Add GitHub as remote origin (replace with YOUR GitHub URL)
git remote add origin https://github.com/YOUR_USERNAME/TerraTrust.git

# Push your stable version to GitHub
git push -u origin master

# Push the stable version tag
git push origin MostStableVersion_S1

# Verify everything was pushed
git remote -v
git log --oneline
git tag -l
