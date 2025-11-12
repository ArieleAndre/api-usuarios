const User = require('../models/user');
const jwt = require('jsonwebtoken');

function generateToken(userId){
    return jwt.sign({id:userId}, 'secreta123', {expiresIn: '1h'});
}

exports.register = async (req, res) => {
    try{
    const {name, email, password} = req.body;

    const userExists = await User.findOne({email});
    if(userExists){
        return res.status(400).json({message: `Email já cadastrado`});
    }

    const user = await User.create({name, email, password});


    const token = generateToken(user._id);

    res.status(201).json({
        id: user._id,
        name: user.name,
        email: user.email,
        token,
        })
    }catch (error) {
    res.status(500).json({ message: 'Erro ao registrar usuário', error: error.message });
  }
};



exports.login = async (req, res) => {
    try{
        const {email, password} = req.body;

        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({message: `Usuário não encontrado`});
        }

        const isMatch = await user.matchPassword(password);
        if(!isMatch){
            return res.status(401).json({message: `Semha incorreta`});
        }

        const token = generateToken(user._id);

        res.status(200).json({
            id: user._id,
            name: user.name,
            email: user.email,
            token,
        });
    }catch(error){
        res.status(500).json({ message: 'Erro ao fazer login', error: error.message });
    }
};