const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
    name: {
    type: String,       // o tipo do campo
    required: true,    
    trim: true,         // remove espaços extras no começo e no fim
  },
  email: {
    type: String,
    required: true,
    unique: true,       // não deixa cadastrar dois usuários com o mesmo e-mail
    lowercase: true,    // transforma tudo em minúsculo automaticamente
  },
  password: {
    type: String,
    required: true,
    minlength: 6,       // senha precisa ter no mínimo 6 caracteres
  }
}, {
  timestamps: true
})


userSchema.pre('save', async function(next) {
    if(!this.isModified('password')) return next;

    const salt = await bcrypt.genSalt(10);

    this.password = await bcrypt.hash(this.password, salt);

    next();
});

userSchema.methods.matchPassword = async function(passwordDigitada){
    return await bcrypt.compare(passwordDigitada, this.password);
}

const user = mongoose.model('User', userSchema);

module.exports = user;