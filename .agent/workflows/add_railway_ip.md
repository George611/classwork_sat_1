---
description: Add your current public IP to Railway MySQL whitelist
---
1. **Find your public IP** (if you don’t already have it):
   ```powershell
   powershell -Command "(Invoke-WebRequest -Uri https://api.ipify.org -UseBasicParsing).Content"
   ```
   The command will output something like `185.97.95.20` – copy that value.
2. **Open Railway** in your browser:
   - Go to https://railway.app and sign in with the account that owns the project.
3. **Select the correct project** that contains the MySQL database you are using.
4. **Open the Database service** (usually listed under *Services* on the left sidebar).
5. **Navigate to the Network / IP Whitelist tab**:
   - In the Database view click the **Network** (or **IP Whitelist**) tab.
6. **Add your IP**:
   - Click the **Add IP** button.
   - Paste the IP you copied in step 1 (e.g., `185.97.95.20`).
   - Press **Save** or **Add**.
   - If you are on a VPN or have a dynamic IP, you can add a CIDR range such as `185.97.95.0/24` to cover a block of addresses.
7. **Verify**:
   - Return to your terminal and restart the dev server:
     ```powershell
     npm run dev
     ```
   - You should now see `Database connected successfully` in the console.
8. **(Optional) Use the full DATABASE_URL**:
   - Add the following line to your `.env` file so you don’t need the separate DB_* vars:
     ```dotenv
     DATABASE_URL=mysql://root:KpVQcFiYDfPyVkCInZbLXbNfrOtDgPZO@hopper.proxy.rlwy.net:33198/railway?ssl=true
     ```
   - The existing `src/config/env.js` already prefers `process.env.DATABASE_URL`.
---
