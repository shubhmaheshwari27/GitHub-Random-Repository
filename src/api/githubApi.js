import { request } from "./apiService";

export const searchRepository = (language, page) => {
    return request({
        endpoint:"/search/repositories",
        params:{
            q: `language:${language}`,
            sort: "stars",
            order: "desc",
            per_page: 100,
            page
        },
    });
}