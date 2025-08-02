export interface MainContForm {
    id?: number,
    title: string,
    description?: string[]
}

export interface MainContForms {
    id?: number,
    catagoryId?: number,
    mainTitle?: string,
    title: string,
    shortDescription?: string,
    lists?: string[],
    description?: string[]
}