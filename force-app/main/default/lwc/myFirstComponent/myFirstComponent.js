import { LightningElement } from 'lwc';

export default class MyFirstComponent extends LightningElement {
  fun = () => {
    console.log('Say Hi');
  }
}