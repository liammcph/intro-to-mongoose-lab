const dotenv = require('dotenv');
dotenv.config();
const mongoose = require('mongoose');

const prompt = require('prompt-sync')();

console.log(`Hello user\n1.Create\n2.View all customers\n3.Update\n4.Delete a customer\n5.Quit`);

const userAction = prompt('choose an action (1-5): ');

const validResponse = ['1', '2', '3', '4', '5']

if (!validResponse.includes(userAction)){
    console.log("invalid")
}
else if (userAction == "1"){

const newCustomerName = prompt('what is the new customer name? ');
const newCustomerAge = Number(prompt("whats the new customer's age? "))


const connect = async () => {
  // Connect to MongoDB using the MONGODB_URI specified in our .env file.
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB');

  // Call the runQueries function, which will eventually hold functions to work
  // with data in our db.
  await runQueries()

  // Disconnect our app from MongoDB after our queries run.
  await mongoose.disconnect();
  console.log('Disconnected from MongoDB');

  // Close our app, bringing us back to the command line.
  process.exit();
};

const runQueries = async () => {
  console.log('Queries running.');
  await createCustomer();
};

const Customer = require('./model.js');

connect();

const createCustomer = async () => {

  const customerData = {
    name: newCustomerName,
    age: newCustomerAge,
  };
  
  const customer = await Customer.create(customerData);
  console.log("New Customer:", customer);
};
}
else if (userAction == "2"){
    const Customer = require('./model.js');
    const connect = async () => {
  // Connect to MongoDB using the MONGODB_URI specified in our .env file.
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB');

  // Call the runQueries function, which will eventually hold functions to work
  // with data in our db.
  await runQueries()

  // Disconnect our app from MongoDB after our queries run.
  await mongoose.disconnect();
  console.log('Disconnected from MongoDB');

  // Close our app, bringing us back to the command line.
  process.exit();
}
    
  const runQueries = async () => {
    const customers = await Customer.find({});
    console.log('All customers:', customers);
  };
    connect();
}
else if (userAction == "3"){
    const idToChange = prompt("input ID of customer needing update: ")
    const newName = prompt("input name for update: ")
    const newAge = Number(prompt("input age for update: "))
    const Customer = require('./model.js');
    const connect = async () => {
  // Connect to MongoDB using the MONGODB_URI specified in our .env file.
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB');

  // Call the runQueries function, which will eventually hold functions to work
  // with data in our db.
  await runQueries()

  // Disconnect our app from MongoDB after our queries run.
  await mongoose.disconnect();
  console.log('Disconnected from MongoDB');

  // Close our app, bringing us back to the command line.
  process.exit();
}
const runQueries = async () => {
    const updatedCustomer = await Customer.findByIdAndUpdate(
  idToChange,
  { name: newName },
  { age: newAge }
);
  };
connect();
}
else if (userAction == "4"){
    const idToDelete = prompt("input ID of customer to be deleted: ")
    const Customer = require('./model.js');
    const connect = async () => {
  // Connect to MongoDB using the MONGODB_URI specified in our .env file.
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB');

  // Call the runQueries function, which will eventually hold functions to work
  // with data in our db.
  await runQueries()

  // Disconnect our app from MongoDB after our queries run.
  await mongoose.disconnect();
  console.log('Disconnected from MongoDB');

  // Close our app, bringing us back to the command line.
  process.exit();
}
const runQueries = async () => {
    const customer = await Customer.findById(idToDelete);
    await customer.deleteOne();
  };
connect();
}
else if (userAction == "5"){
    console.log("exiting...")
    mongoose.connection.close()
}

