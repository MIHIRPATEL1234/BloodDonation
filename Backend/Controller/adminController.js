const Doner = require('../Model/donerSchema');
const Recipient = require('../Model/recipientModel');

exports.getAllDonorsAdmin = async(req,res)=>{
    const doner = await Doner.find();
    res.json(doner);
};

exports.getAllRecipientsAdmin = async(req,res)=>{
    const recipient = await Recipient.find();
    res.json(recipient);
};

exports.updateUserAdmin = async (req, res) => {
    const { id } = req.params;
    let updated = await Doner.findByIdAndUpdate(id, req.body, { new: true });
    if (!updated) {
      updated = await Recipient.findByIdAndUpdate(id, req.body, { new: true });
    }
    if (!updated) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(updated);
};

exports.deleteUserAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    await Doner.findByIdAndDelete(id) || await Recipient.findByIdAndDelete(id);
    res.json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete user" });
  }
};