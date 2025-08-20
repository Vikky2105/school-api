const { getPool } = require("../Models/db");
const geolib = require("geolib");


const addSchool = async (req,res)=>{
    const {name,address,latitude,longitude} = req.body;

    if(!name || !address || latitude==null || longitude==null){
        return res.status(400).json({message:"Please fill all the details"});
    }

    const lat = parseFloat(latitude);
    const lon = parseFloat(longitude);

    if(isNaN(lat) || isNaN(lon)){
         return res.status(400).json({message:"Latitude and Longitude must be a valid number"});
    }

    if(lat <-90 || lat > 90){
         return res.status(400).json({message:"Latitude  must be a between -90 and +90"});
    }

    if(lon<-180 || lon > 180){
         return res.status(400).json({message:"Longitude  must be a between -180 and +180"});
    }

    try{
        const pool = getPool();
        const [result] = await pool.query(
            "INSERT INTO schools (name,address,latitude,longitude) VALUES (?,?,?,?)",
            [name,address,lat,lon]
        );
        res.status(201).json({message:"School added successfully",schoolId:result.insertId})
    }catch(error){
        console.error("DB error:", error);
        res.status(500).json({ error: "Database error" });
    }
}

const getSchool = async (req,res)=>{
    const {latitude,longitude} = req.body;

    if(latitude==null || longitude==null){
        return res.status(400).json({message:"Please fill all the details"});
    }

    const userlat = parseFloat(latitude);
    const userlng = parseFloat(longitude);

    if (isNaN(userlat) || isNaN(userlng)) {
        return res.status(400).json({ message: "Latitude and Longitude must be numbers" });
    }

    const userLocation = {latitude:userlat,longitude:userlng};
   
    try{
        const pool = getPool();
        const [rows] = await pool.query("SELECT * FROM schools");

        const sorted = rows.map((school)=>({
            ...school,
            distance:geolib.getDistance(userLocation,{
                latitude:school.latitude,
                longitude:school.longitude
            })/1000 // Convert to Km
        })).sort((a,b)=>a.distance-b.distance);


        res.status(201).json({message:sorted});

    }catch(error){
        console.log("Error in list School",error);
        res.status(500).json({message:"Error in list School"});
    }
}

module.exports = {addSchool,getSchool};