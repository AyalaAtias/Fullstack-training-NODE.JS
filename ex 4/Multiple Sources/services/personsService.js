const dbRepo = require('../repositories/dbRepo');
const wsRepo = require('../repositories/wsRepo');
const jsonRepo = require('../repositories/jsonRepo');


const gerAllPersons = async() => {
    const dbPer = await dbRepo.getAllPersons()
    const wsPer = await wsRepo.getAllPersons()
    const jsonPer = await jsonRepo.getAllPersons()
    const allPersons = () =>{
        const person = wsPer.map((per)=>{
            const a = {}



    
            const dbId = per.find
            const person = { ,...per, }

        })
        return per
    }
    return allPersons
}


module.exports = {getAllPersons};
