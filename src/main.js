import Vue from "vue";
import App from "./App.vue";
import store from './store'

Vue.config.productionTip = false;
Vue.config.devtools = true;


// we need to add store in Vue instance
new Vue({
  store,
  render: (h) => h(App)
}).$mount("#app");
