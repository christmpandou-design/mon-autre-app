import { EventEmitter } from 'node:events';

const emitter = new EventEmitter();



emitter.on('salut', () => {
  console.log('Bonjour !');
});
emitter.emit('salut');
