var express = require('express');
const app = express();
const mysql = require('mysql2');

var connection=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'info123',
    database:'hospital'
});

connection.connect();
const doctors = [
 ['M.ravi',111,'psychiatry',true],
 ['S.giri',112,'dermatology',true],
 ['P.usha',113,'cardiologist',false],
 
];
const query1="INSERT INTO doctor1(docName, id, specialization, availability) VALUES ?";
connection.query(query1,[doctors],(err,result)=>{
    if(err) throw err;
    console.log('${result.affectedRows} Row inserted',result);
});


const pharmacy = [
   
    ['Amoxicillin', 202, 'Antibiotic', true],
    ['Vitamin C', 203, 'Supplement', true],
    ['Insulin', 204, 'Hormone', false],
    ['Cetirizine', 205, 'Allergy', true],
    ['Omeprazole', 206, 'Acidity', true]
];

const query2 = "INSERT INTO pharmacy1(medicineName, medicineId, category, stock) VALUES ?";

connection.query(query2, [pharmacy], (err, result) => {
    if (err) throw err;
    console.log('${result.affectedRows} Row inserted', result);
});

const staff = [
    ['Ramesh', 301, 'Reception', true],
    ['Suresh', 302, 'Security', true],
    ['Priya', 303, 'Laboratory', false],
    ['Kavya', 304, 'Nursing', true],
    ['Anil', 305, 'Maintenance', true],
    ['Divya', 306, 'Accounts', false]
];

const query3 = "INSERT INTO staff1(staffName, staffId, department, available) VALUES ?";

connection.query(query3, [staff], (err, result) => {
    if (err) throw err;
    console.log('${result.affectedRows} Row inserted', result);
});
const patients = [
    ['Pooja', 401, 'Fever', true],
    ['Rahul', 402, 'Diabetes', true],
    ['Sneha', 403, 'Asthma', false],
    ['Arjun', 404, 'Fracture', true],
    ['Ananya', 405, 'Migraine', false],
    ['Kiran', 406, 'Typhoid', true]
];

const query4 = "INSERT INTO patient1(patientName, patientId, disease, admitted) VALUES ?";

connection.query(query4, [patients], (err, result) => {
    if (err) throw err;
    console.log('${result.affectedRows} Row inserted',result);
});
var  doc_details=require('./appolo/doctors')
var patient_details=require('./appolo/patients')
var drug_details=require('./appolo/pharmacy')
var staff_details=require('./appolo/staff')

app.get('/',(req,res)=>{
    res.send('Welcome to Apollo Hospital')
})

app.use('/doctors',doc_details)
app.use('/patients',patient_details)
app.use('/pharmacy',drug_details)
app.use('/staff',staff_details)

app.listen(8000);
module.exports=connection;

connection.end();