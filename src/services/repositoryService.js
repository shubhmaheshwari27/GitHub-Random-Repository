import { searchRepository } from "../api/githubApi";

export const getRandomRepository = async(language) => {

    const page = Math.floor(Math.random()*10)+1;

    const data = await searchRepository(language, page);
    
    const randomIndex = Math.floor(Math.random()*data.items.length);

    return data.items[randomIndex];
}