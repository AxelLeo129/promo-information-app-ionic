import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import slide1 from '../img/slide-1.jpg';
import slide2 from '../img/slide-2.jpg';
import slide3 from '../img/slide-3.jpg';
import slide4 from '../img/slide-4.jpg';

const CarouselComponent = () => {
	const settings = {
		infinite: true,
		speed: 500,
		slidesToShow: 1,
		slidesToScroll: 1,
		swipe: true,
		autoplay: true,  // Activar autoplay
		autoplaySpeed: 3000,  // Intervalo de 3 segundos
		arrows: true,
		nextArrow: <div className="slick-arrow slick-next" />,
		prevArrow: <div className="slick-arrow slick-prev" />
	};

	return (
		<div className="carousel-container">
			<Slider {...settings}>
				<img src={slide1} alt="Famosa Slide 1"/>
				<img src={slide2} alt="Famosa Slide 2"/>
				<img src={slide3} alt="Famosa Slide 3"/>
				<img src={slide4} alt="Famosa Slide 4"/>
			</Slider>
		</div>
	);
};

export default CarouselComponent;
