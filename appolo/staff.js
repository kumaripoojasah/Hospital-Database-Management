var express= require('express');
var emp=express.Router();
emp.get('/', (req, res)=> {

var EmpDetails = [

{staffName: 'M. rajesh khanna', staffId:101 ,department: 'emergency medical Technician/emergency department', available:'true'},

{staffName: 'S. ganesh chakravathi', staffId:102 ,department: 'radilogic technologist/radiology department', available:'true'},

{staffName: 'H. upendra naidu', staffId:103 ,department: 'clinical pharmacist /pharmacy department', available:'true'},

{staffName: 'L. sithara devi', staffId:104 ,department: 'medical laboratory/laboratory department', available:'true' }

]

res.send(EmpDetails)
});
module.exports=emp;
