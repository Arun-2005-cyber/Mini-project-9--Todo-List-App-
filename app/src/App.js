import React,{useState,useEffect} from 'react'
import {Container,Row,Col,Form,FormGroup,Button,FormControl,ListGroup,ListGroupItem} from 'react-bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css'
function App() {


  const[task,setTask]=useState(()=>{
    const savedTask=localStorage.getItem('tasks');
    return savedTask?JSON.parse(savedTask):[];
  })

  const[newTask,setNewTask]=useState("")

  useEffect(()=>{
    localStorage.setItem('tasks',JSON.stringify(task))
  },[task])

  const addTask=()=>{
     if(newTask.trim()==="") return;
     setTask([...task,{text:newTask,completed:false}])
     setNewTask('')
  }

  const toggleTask=(index)=>{
    const newTasks=[...task];
    newTasks[index].completed=!newTasks[index].completed
    setTask(newTasks)
  }

  const deleteTask=(index)=>{
    const newTasks=task.filter((_,i)=>i!==index);
    setTask(newTasks)
  }
  return (
    
    <>
    <Container>
      <Row className='justify-content-md-center'>
       <Col md={6}>
       <h1 className='text-center'>Todo List App by Arun</h1>
        <Form onSubmit={(e)=>{e.preventDefault();addTask()}}>
          <FormGroup>
            <FormControl
            className='mt-3' 
            type='text'
            value={newTask}
            placeholder='Enter a New Task'
            onChange={(e)=>setNewTask(e.target.value)}
            />
          </FormGroup>
          <Button className='mt-3 w-100'variant='primary'>Add Task</Button>
        </Form>

        <ListGroup className='mt-4'>
          {task.map((task,index)=>{
            return <ListGroupItem 
          key={index}
          className='d-flex justify-content-between align-items-center'
          >
            <span
            style={{textDecoration:task.completed?"line-through":"none",}}
            >
              {task.text}
            </span>
            <div>
              <Button variant={task.completed?"secondary":"success"} onClick={()=>toggleTask(index)} size='sm' className='mr-2'>
                {task.completed?"undo":"Complete"}
              </Button>
              <Button variant='danger' onClick={()=>deleteTask(index)} size='sm' className='mr-2'>
                Delete
              </Button>
            </div>
          </ListGroupItem>
          })}
          
        </ListGroup>
       </Col>
      </Row>
    </Container>
    </>
  )
}

export default App