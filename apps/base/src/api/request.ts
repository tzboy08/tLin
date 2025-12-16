import { createRequest } from "@tlin/request"
import { mockDats } from "./_mock/index";

const request = createRequest({
    timeout: 5000,
    baseURL: import.meta.env.VITE_API_BASE_URL,
}, {
    mock:{
        enabled: true,
        data: mockDats
    }
})

export default request