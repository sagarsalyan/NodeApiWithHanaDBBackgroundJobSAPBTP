Prerequisites
1. Subscription to SAP HANA Cloud
2. SAP HANA Cloud and SAP HANA Schemas & HDI Container instance

Steps
1. Create a folder, e.g. batchjobapi
2. Run cd batchjobapi
3. Run npm init -y ---> this will create package.json
4. Create a file named server.js and add content (Content is in server.js file)
5. Create a file named db.js and add content (Content is in db.js)
6. Create manifest.yml and add content (Content is in manifest.yml)
    Here for env variables, check Service Key of HDI Conatiner Instance
    HANA_SERVER - host + ":" + port
    HANA_USER - user
    HANA_PASS - password
7. Do --> npm install express uuid @sap/hana-client
8. Create a table to store background job information
    CREATE COLUMN TABLE "TASKS" (
        "ID" NVARCHAR(36) NOT NULL,
        "NAME" NVARCHAR(255),
        "STATUS" NVARCHAR(20),
        "RESULT" NVARCHAR(1000),
        PRIMARY KEY ("ID")
    );

    Note: In server.js schema name in the query is EEBCCD3B4A1E4A4B835B404E3671B756, check schema name of table in Database explore, and maintain correctly in code