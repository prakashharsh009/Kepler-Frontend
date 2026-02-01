# Delete Backend Folder

The backend folder in KeplerApp only contains locked `node_modules` files. 

To completely remove it:

1. **Close any running processes** that might be using Prisma client:
   - Close VS Code/Cursor if it has the backend folder open
   - Stop any running Node.js processes
   - Close any Prisma Studio instances

2. **Then delete manually**:
   ```powershell
   cd c:\Users\Harsh\Kepler\KeplerApp
   Remove-Item -Path backend -Recurse -Force
   ```

   Or use Windows Explorer to delete the `backend` folder.

**Note**: All source files have already been moved to `KeplerBackend` folder. The remaining `backend` folder only contains `node_modules` which can be safely deleted.
