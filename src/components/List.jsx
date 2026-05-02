// scrivendo "names" ho accesso all'array, prendendolo come promp sottoforma di parametro formale
export default function List({names}){
    return(
      <ul>
        {/* per ogni name ritornami un list item che conterrà il singolo name */}
        {names.map((name)=>{
          return (
            <li className="listNames" key={name}>{name}</li>
          )
        })}
      </ul>
    )
}
