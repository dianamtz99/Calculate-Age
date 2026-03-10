const getAge = (fecha:string) => {
    const birthday = new Date(fecha)
    const today = new Date()

    
    const edad = (today.getFullYear() - birthday.getFullYear())
    if (today.getMonth() < birthday.getMonth()){
        return edad -1;
        } else if (birthday.getMonth() === today.getMonth()){
            if (today.getDate() < birthday.getDate()){
            return edad -1;
            } else {
            return edad;
            }
        }
        return edad;
    }

console.log(getAge("1999-06-22"));
console.log(getAge("1995-12-20"));
console.log(getAge("2010-05-05"));