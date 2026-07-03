var express= require('express')

var drug = express.Router()

drug.get('/',(req,res)=>{

var drugDetails = [

{medicineName: "astorvatatin", medicineId :600, category: 'cardiovascular', stock: 'true'},

{medicineName: "Lisinopril", medicineId: 601, category: 'cardiovascular', stock: 'true'},

{medicineName: "Metformin", medicineId: 602, category: 'diabetes', stock: 'true'},

{medicineName: "amlodinpine", medicineId: 603, category: 'cardiovascular', stock: 'true'},

{medicineName: "Omeprazole", medicineId: 604, category: 'gastrointestinal', stock: 'true'},

{medicineName: "Albuterol", medicineId: 605, category: 'respiratory', stock: 'true'},
]


res.send(drugDetails);
});
module.exports = drug;
