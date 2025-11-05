const User = require('../Model/donerSchema');

exports.registerUser = async (req,res)=>{
    const { name, email, password, bloodGroup, role, anyDisease, anyMedicine } = req.body;
    const userExists = await User.findOne({ email });
    if(userExists){
        res.json({ message: "User Already Exists" });
    }
    else{
        const newUser = new User({name,email,password,bloodGroup,role,anyDisease,anyMedicine});
        await newUser.save();
        res.json({message:"Registered Successfully",user:newUser});
    }
};
exports.loginUser = async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
        return res.json({ message: 'User not found' });
    }
    if (user.password !== password){
        return res.json({ message: 'Invalid Password' });
    }
    res.json({ message: 'Login Successful', user });
};
exports.getUser = async(req,res)=>{
    const user = await User.findById(req.params.id);
    if(!user){
        return res.json({message:"User Not Found"});
    }
    return res.json(user);
};
exports.getAllDonors = async (req,res)=>{
    const donors = await User.find({ role: 'donor' });
    res.json(donors);
};
exports.deleteUser = async (req,res)=>{
    const user = await User.findByIdAndDelete(req.params.id);
    if(!user){
        return res.json({message:"User Not Found"});
    }
    res.json({ message: 'User Deleted Successfully' });
};
exports.updateUser = async (req,res)=>{
        const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if(!user){
            return res.json({ message: "User Not Found" });
        }
        res.json(user);
};
exports.getDonorsByBloodGroup = async (req, res) => {
  const { bloodGroup } = req.params;
    const donors = await User.find({ role: 'donor', bloodGroup });
    res.json(donors);
};