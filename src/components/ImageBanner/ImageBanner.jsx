import "./ImageBanner.css";

export const ImageBanner = () => {
  return (
    <section className="banner-container">
      <div className="banner-item">
        <img src="/img/logo1.jpg" alt="Banner 1" />
      </div>
      <div className="banner-item">
        <img src="/img/logo2.jpg" alt="Banner 2" />
      </div>
    </section>
  );
};