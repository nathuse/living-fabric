import axios from "axios";

export const getProducts = async () => {
    try{
        const response = await axios.post(
            "https://mock.shop/api",
            {
            query: `
            {
                products(first:4){
                    edges {
                        node {
                            id
                            title
                            images(first:1){
                                edges {
                                    node{
                                        url
                                    }
                                }
                            }
                            variants(first: 1) {
                                edges {
                                    node {
                                        price {
                                            amount
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }`
    }
);

        return response.data.data.products.edges;
    }catch (error) {
        console.error("API ERROR:", error);
        return [];
    }
};