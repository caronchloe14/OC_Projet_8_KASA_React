import "./slideshow.css"

function Slideshow(){
    return (
        <section className="slideshow">
            
            <div className="slideshow-nav">
                <button type="button" aria-label="Image précédente">
                    <i className="fa-solid fa-chevron-left"></i>
                </button>

                <button type="button" aria-label="Image suivante">
                    <i className="fa-solid fa-chevron-right"></i>
                </button>
            </div>

            <div className="slideshow-page">
                <p>{}/3</p>
            </div>
            
        </section>
    )
}

export default Slideshow;