const mongoose = require("mongoose");

if (process.argv.length < 3) {
    console.log('give password as argument')
    process.exit(1)
}

const password = process.argv[2];
const encodedPassword = encodeURIComponent(password);

const url = `mongodb+srv://inkon601_db_user:${encodedPassword}@cluster0.uxvoyys.mongodb.net/noteApp?retryWrites=true&w=majority&appName=Cluster0`;

mongoose.set("strictQuery", false);

mongoose.connect(url, { family: 4});

const noteSchema = new mongoose.Schema({
    content: String, 
    important: Boolean,
})

const Note = mongoose.model("Note", noteSchema);


Note.find({ important: !false }).then(result => {
    result.forEach(note => {
        console.log(note);
    })
    mongoose.connection.close();
})

// const note = new Note({
//     content: "I like social media",
//     important: false,
// })


// const note1 = new Note({
//     content: "I love Engineering",
//     important: true,
// })

// note.save().then(result => {
//     console.log("note saved!");
//     mongoose.connection.close();
// })


