const EventEmitter = require('events');
const userEvents = new EventEmitter();

userEvents.on('userCreated', (user) => {
    // Handle user created event
});

module.exports = userEvents;
