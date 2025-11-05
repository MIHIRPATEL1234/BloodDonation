const Recipient = require('../Model/recipientModel');
const User = require('../Model/donerSchema');
exports.addRecipient = async (req, res) => {
  try {
    const { name, email,  password ,bloodGroup, unitsRequired, hospital, message } = req.body;
    const newRecipient = new Recipient({ name, email, password ,bloodGroup, unitsRequired, hospital, message });
    await newRecipient.save();
    res.json({ message: 'Blood request submitted successfully', recipient: newRecipient });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
exports.loginUser = async (req,res)=>{
    const { email, password } = req.body;
    const user = await Recipient.findOne({ email });
    if (!user) {
        return res.json({ message: 'User not found' });
    }
    if (user.password !== password){
        return res.json({ message: 'Invalid Password' });
    }
    res.json({ message: 'Login Successful', user });
};

exports.getRecipients = async (req, res) => {
  try {
    const recipients = await Recipient.find();
    res.json(recipients);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteRecipient = async (req, res) => {
  try {
    const recipient = await Recipient.findByIdAndDelete(req.params.id);
    if (!recipient) return res.json({ message: 'Recipient not found' });
    res.json({ message: 'Request deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getDonorsByBloodGroup = async (req, res) => {
  const { bloodGroup } = req.params;
  const donors = await User.find({ role: 'donor', bloodGroup });
  res.json(donors);
};