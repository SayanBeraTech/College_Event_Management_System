import Event from "../models/Event.js";

export const createEvent = async (req, res) => {
  try {
    const event = new Event(req.body);
    await event.save();
    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getEvents = async (req, res) => {
  try {
    const events = await Event.find();
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const registerEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const { userEmail } = req.body;

    const event = await Event.findById(id);
    if (!event.registeredUsers.includes(userEmail)) {
      event.registeredUsers.push(userEmail);
      await event.save();
    }
    res.json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
