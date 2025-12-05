/* eslint-disable no-unused-vars */
const Service = require('./Service');

/**
* Get all todolist
* Get all active todolit by default
*
* includeUnderscoredone Boolean Is include done todolist (optional)
* name String Filter todolist by name (optional)
* returns List
* */
const todolistGET = ({ includeUnderscoredone, name }) => new Promise(
  async (resolve, reject) => {
    try {
      resolve(Service.successResponse({
        includeUnderscoredone,
        name,
      }));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
      ));
    }
  },
);
/**
* Create new todolist
* Create new todolist to db
*
* createOrUpdateTodolist CreateOrUpdateTodolist 
* returns Todolist
* */
const todolistPOST = ({ createOrUpdateTodolist }) => new Promise(
  async (resolve, reject) => {
    try {
      resolve(Service.successResponse({
        createOrUpdateTodolist,
      }));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
      ));
    }
  },
);
/**
* Delete existing todolist by id
* Delete existing todolist by todolist id
*
* todolistId String todolist id for update
* returns _todolist__todolistId__delete_200_response
* */
const todolistTodolistIdDELETE = ({ todolistId }) => new Promise(
  async (resolve, reject) => {
    try {
      resolve(Service.successResponse({
        todolistId,
      }));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
      ));
    }
  },
);
/**
* Update existing todolist
* Update existing todolist by todolist id
*
* todolistId String todolist id for update
* createOrUpdateTodolist CreateOrUpdateTodolist 
* returns Todolist
* */
const todolistTodolistIdPUT = ({ todolistId, createOrUpdateTodolist }) => new Promise(
  async (resolve, reject) => {
    try {
      resolve(Service.successResponse({
        todolistId,
        createOrUpdateTodolist,
      }));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
      ));
    }
  },
);

module.exports = {
  todolistGET,
  todolistPOST,
  todolistTodolistIdDELETE,
  todolistTodolistIdPUT,
};
