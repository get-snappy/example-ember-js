import EmberRouter from '@embroider/router';
import config from 'snappy-example-ember-js/config/environment';

export default class Router extends EmberRouter {
  location = config.locationType;
  rootURL = config.rootURL;
}

Router.map(function () {
  this.route("checkout");});
