const { dbReady,getPool } = require("./db");

(async ()=>{
    try{
        await dbReady;
        let pool = getPool();

        if(!pool){
            throw new Error("Database is not ready yet");
        }

        await pool.query(`
            CREATE TABLE IF NOT EXISTS schools (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            address VARCHAR(255) NOT NULL,
            latitude FLOAT NOT NULL,
            longitude FLOAT NOT NULL
            )
        `);
        console.log("'schools' table is ready");
    } catch (err) {
        console.error("Error creating table:", err.message);
    }

})();