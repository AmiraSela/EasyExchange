# EasyExchange

Place the contents of all three ZIPs in the same folder or clone the complete repository. In the folder containing server.js, open a terminal and run `node server.js` with Node.js 24 or newer. Open http://127.0.0.1:3000. Stop with Ctrl+C. No npm installation is needed.

To keep earlier data, stop the old server and copy kembimorja.db into this folder before starting. New databases use sample rates. Rates are entered manually.

## Demo and API checks

Open Chrome DevTools → Network → Fetch/XHR and reload. Click an entry to inspect its Request Method, Payload and Response.

| Method | Exchange Rates | History |
|---|---|---|
| GET | /api/rates | /api/history |
| POST | /api/rates | /api/history |
| PUT | /api/rates/:id | /api/history/:id |
| DELETE | /api/rates/:id | /api/history/:id |

1. Both lists load with GET. Open Exchange Rates and save USD/MKD at 56 as an example. This sends POST with pair and rate.
2. Open Converter, select USD/MKD and convert 100. POST sends pair and amount. SQLite stores the rate. The page displays 5600 MKD.
3. Open History and click Edit. Converter opens. Change the amount to 50 and save. PUT updates the original record. Verify 2800 MKD in History.
4. Edit the rate to 57. Existing conversions keep their original rate. Delete the test records in History and Exchange Rates with DELETE.
5. Refresh and check that the changes persist.

## Team responsibilities

- Nafije — index.html and style.css. Explain forms, responsive styling and navigation.
- Amira — script.js. Explain panel switching, fetch, conversion and editing.
- Edona — server.js and database.js. Explain routes, validation and SQLite.

[GitHub repository](https://github.com/AmiraSela/EasyExchange)
