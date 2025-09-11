// There ia where we put our state, getters, actions, mutations and all that stuff

// make a Request from here to our back-end which is jason placeholder
// boilerplate for our modules

import axios from "axios";

// Yeh state humko todos component me get krny k liye getters add karna hon gy
const state = {
  todos: []
};

const getters = {
    allTodos: (state) => state.todos
};

// We need an action that's going to make a request to get a response and then call a mutation (actually does mutates the state)
const actions = {
    async fetchTodos({commit}) {
        const response = await axios.get('https://jsonplaceholder.typicode.com/todos');
        commit('setTodos' , response.data);
    },

    async addTodo({commit} , title) {
        const response = await axios.post('https://jsonplaceholder.typicode.com/todos' , {title, completed: false} );
        commit('newTodo', response.data);
    },
// I don't have to store the response in the variable
    async deleteTodo ({ commit } , id) {
        await axios.delete(`https://jsonplaceholder.typicode.com/todos/${id}`);
        commit('removeTodo' , id)
    },
};

// Add it to our state
const mutations = {
    setTodos: (state , todos) => (state.todos = todos),
    newTodo: (state, todo) => state.todos.unshift(todo),
    removeTodo: (state, id) => state.todos = state.todos.filter(todo => todo.id != id)
};

export default {
    state,
    getters,
    actions,
    mutations
}
