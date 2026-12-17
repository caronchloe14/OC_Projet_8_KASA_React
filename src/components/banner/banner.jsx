import './banner.css';

function Banner({ image }) {
  return (
    <div
      className="banner"
      style={{ '--banner-image': `url(${image})` }}
    >
    </div>
  );
}

export default Banner;