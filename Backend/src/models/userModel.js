import mongoose from "mongoose";


const userSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    username:{
        type: String,
        required: true,
        // 💡 BUG FIX: Changed 'uniqe' to 'unique' (Mongoose index keyword)
        // Without this, MongoDB wouldn't enforce uniqueness on usernames.
        unique: true
    },
    email:{
        type: String,
        required: true,
        // 💡 BUG FIX: Changed 'uniqe' to 'unique' (Mongoose index keyword)
        // Without this, MongoDB wouldn't enforce uniqueness on emails.
        unique: true
    },
    password:{
        type: String,
        required: true
    }
},
{
    timestamps: true
}
)

export default mongoose.model('User' , userSchema );