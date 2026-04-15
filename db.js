const db = new PouchDB('deck');

export async function savePokemon(pokemon) {
     try {
        const existing = await db.get(pokemon.id.toString());
        existing.level += 1;
        await db.put(existing);
     } catch (err) {
       await db.put(
            {
                _id: pokemon.id.toString(),
                name: pokemon.name,
                image: pokemon.image,
                level: 1
            });
     }
}

export async function getDeck(){
    const result = await db.allDocs({include_docs: true});
    return result;
}