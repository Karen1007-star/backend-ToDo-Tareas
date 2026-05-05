const express = require("express")
const app = express()

app.use(express.json())
const PORT=3000;

// array de tareas
let tareas =[]

// Empecemos el CRUD
// Get - mostrar
app.get("/tareas",(req,res)=>{
    res.json(tareas);
})

//Post - agregar tareas
app.post("/tareas",(req,res)=>{
    if(!titulo) return res.status(400).json({error: "El titulo es obligatorio"})
    const {titulo} = req.body
    const nuevaTarea = {
        id: Date.now(),
        titulo,
        completado : false
    }
    tareas.push(nuevaTarea)
    res.json(nuevaTarea)
})

// Put - Editar tareas, patch es mejor que put
app.patch("/tareas/:id",(req,res)=>{
    const id = Number(req.params.id)
    const {titulo,completado} = req.body
    const existe =tareas.some(t=>t.id===id); // some devuelve trues o falses
    if(!existe){
        return res.status(404).json({ error: "tarea no encontrada" })
    }
    tareas = tareas.map((ta)=>{
        if(ta.id === id){
            return{
                ...ta,
                ...(titulo!=undefined ? {titulo}: {}),
                ...(completado!=undefined ? {completado: !ta.completado} : {}) 
            }
        }
        return ta;
    })
    return res.status(200).send({mensaje: "Tarea Actualizada"}) 
})

//Delete - eliminar
app.delete("/tareas/:id",(req,res)=>{
    const id= Number(req.params.id)
    if(isNaN(id)){
        return res.status(400).json({ERROR:"ID no reconocida"})
    }
    
    const existe = tareas.some(t => t.id === id);

    if (!existe) {
        return res.status(404).json({ error: "Tarea no encontrada" });
    }
    
    tareas = tareas.filter(index => index.id!=id)
    return res.status(200).json({mensaje:"Tarea eliminada"})
})

//
app.listen(PORT,()=>{
    console.log("Se esta escuchando");
})