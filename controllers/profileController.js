
const profiles = require('../models/profileModel')

// To create profile
exports.addProfileController = async (req, res) => {
    const { name, email, phone } = req.body
    const profileImage = req.file ? req.file.filename : null

    try {
        const newProfile = await profiles.create({
            name, email, phone, profileImage
        })
        res.status(201).json(newProfile)
    } catch (err) {
        res.status(405).json("error")
    }
}

// To get all profiles
exports.getProfileController = async (req, res) => {
    try {
        const allProfiles = await profiles.find()
        res.status(200).json(allProfiles)
    } catch (err) {
        res.status(405).json("error")
    }
}

// To update profile
exports.editProfileController = async (req, res) => {
    const { id } = req.params
    const { name, email, phone } = req.body
    const updatePicture = req.file ? req.file.filename : req.body.profileImage

    try {
        const updateProfile = await profiles.findByIdAndUpdate(
            { _id: id },
            { name, email, phone, profileImage: updatePicture },
            { new: true }
        )
        res.status(200).json(updateProfile)
    } catch (err) {
        res.status(405).json("error")
    }
}

// To delete profile
exports.deleteProfileController = async (req, res) => {
    const { id } = req.params

    try {
        const deleteProfile = await profiles.findByIdAndDelete({ _id: id })
        res.status(200).json(deleteProfile)
    } catch (err) {
        res.status(405).json("error")
    }
}
