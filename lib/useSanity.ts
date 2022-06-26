function projectId(){
    const projectId = process.env.SANITY_PROJECT_ID as string
    
    return projectId
}

function token(){
    const token= process.env.SANITY_TOKEN as string
    
    return token
}

function dataset(){
    const dataset = process.env.SANITY_DATASET as string
    
    return dataset
}

export { projectId, token, dataset }