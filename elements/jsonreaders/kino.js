import fs from "fs"


let Kinolar = []


if (fs.existsSync('Kinolar.json')) {
    Kinolar = JSON.parse(fs.readFileSync('Kinolar.json', 'utf-8'))
}

function addkino(){
    fs.writeFileSync('Kinolar.json', JSON.stringify(Kinolar, null, 2), 'utf-8')
}

export {Kinolar,addkino}