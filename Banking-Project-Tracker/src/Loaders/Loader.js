export const loader= async ({params}) => {
    const res =await fetch(`http://localhost:4000/projects/${params.id}`)
    const data = await res.json()
    return data
}
