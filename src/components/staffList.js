import faker from "faker"

const staffList = [
    {
        "key" : 0,
        "avatar" : faker.image.avatar(),
        "name" : faker.name.firstName(),
        "description" : faker.name.jobTitle(),
        "number" : faker.datatype.number({min: 1, max: 5})
    },
    {
        "key" : 1,
        "avatar" : faker.image.avatar(),
        "name" : faker.name.firstName(),
        "description" : faker.name.jobTitle(),
        "number" : faker.datatype.number({min: 1, max: 5})
    },
    {
        "key" : 2,
        "avatar" : faker.image.avatar(),
        "name" : faker.name.firstName(),
        "description" : faker.name.jobTitle(),
        "number" : faker.datatype.number({min: 1, max: 5})
    },

]

export default staffList;