var express= require('express');
var doc=express.Router();

doc.get('/', (req, res)=> {

var doctorsDetails = [

{docName: 'M.ravi', id: 111, specializat
    : 'psychiatry', availability: true },
 {docName: 'S.giri', id: 112, specialityIn: 'dermatology', availability: true },

{docName: 'P.usha', id: 113, specialization: 'cardiologist', availability: false },

{ docName: 'L.sita', id: 114, specialization: 'anesthesiology', availability: true}, 

{docName: 'J.kiran', id: 116, specialization: 'general checkup', availability: true},
]
res.send(doctorsDetails)
});
module.exports = doc;