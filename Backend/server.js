import express from 'express'
import cors from 'cors'
import 'dotenv/config'
const app = express()



app.use(cors({
    origin:process.env.CLIENT_URL
})) 
const data = [
    {
        id: 1,
        todo: 'task1',
        isCompleted: false
    },
    {
        id: 2,
        todo: 'task2',
        isCompleted: false
    },
    {
        id: 3,
        todo: 'task3',
        isCompleted: false
    },
    {
        id: 4,
        todo: 'task4',
        isCompleted: false
    },
    {
        id: 5,
        todo: 'task5',
        isCompleted: false
    },
]

app.get('/', (req, res) => {
    res.send('hello')
})
app.get('/api', (req, res) => {
    res.json(data)
})

app.listen(3000, () => {
    console.log('server is running om http://localhost:3000/');

})