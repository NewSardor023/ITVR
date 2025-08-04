import { useParams } from 'react-router-dom';
import Footer from '../../../components/Footer';
import newsData from '../data';

const NewDetail = () => {
    const { id } = useParams();
    const news = newsData.find((n) => n.id === id);

    if (!news) return <div className="container">Yangilik topilmadi.</div>;

    return (
        <div className="container my-5">
            <div className="news-block">
                <div className="row align-items-center">
                    <div className="col-md-6 col-12 mb-4 mb-md-0">
                        <h3>{news.title}</h3>
                        <p>{news.fullText}</p>
                        <span className="date">{news.date}</span>
                    </div>
                    <div className="col-md-6 col-12 text-center">
                        <img className="news-img img-fluid rounded" src={news.Img} alt="News" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NewDetail;
