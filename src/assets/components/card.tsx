interface itf{
    titulo: string;
    texto: String;
    image: string;
}

export default function Card({titulo, texto, image}: itf){

    let imageHref = "src/assets/img/" + image;
    return(
        <div className="w-full md:w-1/4 p-3 flex justify-center">
            <div className="flex md:flex-col box-white rounded-5 w-100">
                <div className="flex-1 p-0">
                    <img src={imageHref} className="w-100 h-auto rounded-s-4xl md:rounded-bl-none md:rounded-t-4xl" alt=""/>
                </div>
                <div className="flex-1 pt-1 px-2">
                    <p className="mb-1 text-xl font-bold">{titulo}</p>
                    <p className="text-sm">{texto}</p>
                </div>
            </div>
        </div>
    )
}
