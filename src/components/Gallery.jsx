function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1556740749-887f6717d7e4",
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    "https://images.unsplash.com/photo-1551434678-e076c223a692"
  ]

  return (
    <section className="container py-5">
      <h2 className="section-title text-center">
        Aplicación PayBus
      </h2>

      <div className="row">

        {images.map((img, index) => (
          <div
            className="col-md-4 mb-4"
            key={index}
          >
            <img
              src={`${img}?auto=format&fit=crop&w=700&q=80`}
              className="img-fluid gallery-img shadow"
              alt="PayBus"
            />
          </div>
        ))}

      </div>
    </section>
  )
}

export default Gallery