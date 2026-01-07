export type NewsResponse ={
    data:string,
    totalResults:number,
    articles:Article[]
}
export type Source ={
    id:string,
    name:string
}
export type Article ={
    source:Source,
    author:string,
    title:string,
    description:string|null,
    url:string|null,
    urlToImage:string|null,
    publishedAt:Date|string,
    content:string|null
}