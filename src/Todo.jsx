// export default function Todo({ task ,isDone}) {
//     if(isDone){
//         return <li>Done: {task}</li>
//     }
//     return <li>Not Done Yet: {task}</li>
// }


// consitional rendaring : 3 ternary
// condition? true : false

export default function ToDo({task, isDone, time = 20}) {
    return isDone ? <p> {task} : Done time --- {time}</p> : <p>{task} : Not Done --- time: {time}</p>
}