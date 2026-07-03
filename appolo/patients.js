var express =require('express')

var patient = express.Router();

patient.get('/', (req, res) => {
var patientDetails = [

{ patientName: 'M.rajesh', patientId:68, disease:'typhoid' , admitted: 'true' },

{ patientName: 'M.ganesh', patientId:69, disease:'dengue' , admitted: 'true' },

{ patientName: 'M.upendra', patientId:70, disease:'malaria' , admitted: 'true' },

{ patientName: 'S.sitara', patientId:71, disease:'flu' , admitted: 'true' },

]
res.send(patientDetails)
});

module.exports = patient;