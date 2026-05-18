const Message = require('../models/message');

//Post messages
//Send a message to another alumni
const sendMessage = async(req, res) => {
    try {
        const { receiverId, content } = req.body;

        if (req.userId === receiverId) {
        return res.status(404).json({ message: 'You cannot message yourself'});
        }

        const message = new Message({ 
            sender: req.userId,
            recipient: receiverId,
            content
        });

        await message.save();
        res.status(200).json({ message: 'Message sent!', data: message });

    } catch (error) {
        return res.status(404).json({ message: 'Error while sending message', error: error.message });
    }
}

//Get messages

const getMessage = async (req, res) => {
    try {
        const messages = await Message.find({ $or: [{ sender: req.userId, recipient: req.params.receiverId },
            { sender: req.params.receiverId, receiver: req.userId }] }
        ). populate('sender', 'name').populate('receiver', 'name').sort({ createdAt: 1 });

        res.status(200).json({ messages });
    } catch {
        res.status(404).json({ message: 'Error fetching conversation', error: error.message })
    }
}

//Patch messages

const patchMessage = async (req, res) => {
    try {
        const existingMessage = await Message.findById({ existingMessage: req.params.messageId });

        if(!esistingMessage) { res.status(404).json({ message: 'Message not found'});}

        if (message.recipient.toString() !== req.userId) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        message.isRead = true;
        await message.save();

        res.status(200).json({ message: 'Message marked as read'});

    }  catch {
        return res.status(404).json({ message: 'Error updating message', error: error.message});
    }
}

//Delete message

const deleteMessage = async (req, res) => {
    try {
        const message = await findById({ message: req.params.messageId });

        if (!message) {
            return res.status(403).json({ message: 'Message not found'});
        }

        return res.status(200).json({ message: 'Message deleted successfully', result: [] });

        // if (message.recipient.toString() && message.sender.toString())
    } catch ( error ) {
        res.status(404).json({ message: 'Error while deleting message', error: error.message });
    }
}

module.exports = {
    sendMessage, getMessage, patchMessage, deleteMessage

}
