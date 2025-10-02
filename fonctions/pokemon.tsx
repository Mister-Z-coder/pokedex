export function getPokemonId(url:string):number{
    return parseInt(url.split('/').at(-2)!,10)
    //split tranforme l'url en segment ["https","","pokemon",...]
    //at(-2) Recupère l'avant dernier élément qui est le nombre
    //parseInt() transforme le nombre (string) recupéré en entier 
}