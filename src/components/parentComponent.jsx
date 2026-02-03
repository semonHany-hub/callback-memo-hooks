import React, {useState, useCallback, useMemo} from 'react'
import Title from './Title'
import Counter from './Counter'
import Button from './Button'

function ParentComponent() {
    const [age, setAge]=useState(10);
    const [salary, setSalary]=useState(2000);

    const ageHandler= useCallback(()=>{
        setAge(prevAge=>prevAge+1);
    }, [age]);

    const isAdult= useMemo(()=>{
      let i=1;
      while(i<300000000) i++;
      //this loop doesn't affect the retun only it slows down the computation rate of this function to check the role of useMemo().

      return age>20 && age<60? true:false;
    }, [age]);

    const salaryHandler= useCallback(()=>{
        setSalary(prevSalary=>prevSalary+500);
    }, [salary]);

  console.log("parent component rendered...");
  return (
    <div>
      <Title/>
      <Counter text="age" counter={age} />
      <Button handler={ageHandler}>Increment Age</Button>
      <br/>
      <span>{isAdult? 'adult': 'child'}</span>
      <br/>
      <Counter text="salary" counter={salary} />
      <Button handler={salaryHandler}>Increment Salary</Button>
    </div>
  )
}

export default React.memo(ParentComponent);
