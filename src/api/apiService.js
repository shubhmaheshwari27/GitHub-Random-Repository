import api from "./api"

export const request = async ({
    endpoint,
    method = "GET",
    headers={},
    params={},
    data={},
}) => {
    const response = await api({
        url: endpoint,
        method,
        headers,
        params,
        data
    })
    return response.data;
}