function validateUserInput(name, age){

  if(name === "") {
  throw new Error("Error String cannot be empty");
  }

  if(age < 24) {
  throw new Error("Error Age cannot be less than 24");

  }

  return "Success";
}

  try {
    console.log(validateUserInput("Zaeem", 24));

  } catch (error) {
    console.log(error.message);
  }

function multipleErrorTypes(name, age) {
 if(typeof name !== "string") {
  throw new TypeError("Error Name must be a string");

}

 if(typeof age !== "number") {
  throw new TypeError("Error Age must be a number");

}

 if(age < 24) {
  throw new RangeError("Error Age cannot be less than 24");

}

 if(name === "") {
  throw new Error("Error String cannot be empty");

}

 return "Successful Validation";

}

 try {
    console.log(multipleErrorTypes("Zaeem", 24));

  } catch (error) {

    console.log(error.name);
    console.log(error.message);
  } 

  