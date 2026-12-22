import { log } from 'node:console';
import { EventEmitter } from 'node:events';

const emitter = new EventEmitter();

emitter.on('salut', () => {
    console.log('salut');


});

emitter.emit('salut')