const { EventEmitter } = require('node:events');

class Session extends EventEmitter {
  open(name) { this.emit('greet', name); }
  close() { this.emit('exit'); }
}

const session = new Session();
session.on('greet', name => console.log('Hello,', name));
session.on('exit', () => console.log('Session ended'));

const button = new EventEmitter();
button.once('click', event => session.open(event.target));
button.emit('click', { target: 'Ishaan' });
session.close();

// The timer and immediate may swap order at the top level.
console.log('Synchronous start');
setTimeout(() => console.log('Timer'), 0);
setImmediate(() => console.log('Immediate'));
process.nextTick(() => console.log('Next tick'));
console.log('Synchronous end');
