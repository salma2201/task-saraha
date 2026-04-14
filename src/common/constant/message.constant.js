
const generatemessage = (entity)=> {
return {
alreadyExist :`${entity} already_exists` ,
notFound: `${entity} not found` ,
created :`${entity} created successfully` ,
update: `${entity} update successfully` ,
deleted :`${entity} deleted successfully` ,
failToUpdate: `fail to update ${entity}` ,
failToDelete: `fail to delete ${entity}` 
};
};
export const MESSAGE={
user: generatemessage("user"),
product: generatemessage("product"),
category: generatemessage("category"),
brand: generatemessage("brand"),

}
