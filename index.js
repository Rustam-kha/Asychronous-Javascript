const fs = require('fs');
const superagent = require('superagent');

// Function to read a file and return a Promise
const readFilePro = (file) => {
    return new Promise((resolve, reject) => {
        fs.readFile(file, 'utf8', (err, data) => {
            if (err) reject('I could not find that file');
            else resolve(data);
        });
    });
};

// Function to write data to a file and return a Promise
const writeFilePro = (file, data) => {
    return new Promise((resolve, reject) => {
        fs.writeFile(file, data, (err) => {
            if (err) reject('I could not write to that file');
            else resolve('success');
        });
    });
};

// Asynchronous execution using Promises
// readFilePro(`${__dirname}/asy.txt`)
//     .then((data) => {
//         console.log(`Breed: ${data}`);

//         // Fetch dog image
//         return superagent.get(`https://dog.ceo/api/breed/${data}/images/random`);
//     })
//     .then((res) => {
//         console.log(res.body.message);
        
//         // Write image URL to file
//         return writeFilePro(`${__dirname}/dog-img.txt`, res.body.message);
//     })
//     .then(() => {
//         console.log('Random dog image saved to file.');
//     })
//     .catch((err) => {
//         console.error(err);
//     });

const getDogPic = async () => {
    try {
        const data = await readFilePro(`${__dirname}/dog-img.tx`);
        console.log(`Breed:${data}`);

        const res = await superagent.get(`https://dog.ceo/api/breed/${data}/images/random`);
        console.log(res.body.message);

        await writeFilePro(`${__dirname}/dog-img.txt`, res.body.message);
        console.log('Random dog image saved to file.');
    } catch (err) {
        console.log(err);
    }
    
    
}
getDogPic();