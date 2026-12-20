import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import bean1 from "../../assets/Image (1).png";
import bean2 from "../../assets/image (2).png";
import bean3 from "../../assets/imge.png";
import "./cofeCards.css";

function CofeCards() {
  return (
    <section className="section-1">
      <div className="div-1">
        <div className="div-2">
          <h2 className="h2-1">That is Our Best Offer</h2>
          <p className="p-1">
            A coffee shop will help you to tell the audience what your <br />
            business.
          </p>
        </div>

        <div className="div-3">
          <button className="button-1" aria-label="Previous">
            <FiChevronLeft />
          </button>
          <button className="button-2" aria-label="Next">
            <FiChevronRight />
          </button>
        </div>
      </div>

      <div className="div-4">
        <div className="div-5">
          <div className="div-6">
            <img src={bean1} alt="Brazilian coffe beans" className="img-1" />
          </div>

          <span className="span-1">$ 5.99</span>
          <h3 className="h3-1">Brazilian coffe beans</h3>
          <p className="p-2">
            Coffee that's always you handle your own the way you like.
          </p>

          <div className="div-7">
            <div className="div-8">
              <span className="span-2">3</span>
              <div className="div-9">
                <button className="button-3">+</button>
                <button className="button-4">-</button>
              </div>
            </div>

            <button className="button-5">
              <span className="span-3">Get Delivery</span>
            </button>
          </div>
        </div>

        <div className="div-5">
          <div className="div-6">
            <img src={bean2} alt="Vietnam coffe beans" className="img-1" />
          </div>

          <span className="span-1">$ 4.99</span>
          <h3 className="h3-1">Vietnam coffe beans</h3>
          <p className="p-2">
            Coffee that's always you handle your own the way you like.
          </p>

          <div className="div-7">
            <div className="div-8">
              <span className="span-2">2</span>
              <div className="div-9">
                <button className="button-3">+</button>
                <button className="button-4">-</button>
              </div>
            </div>

            <button className="button-5">
              <span className="span-3">Get Delivery</span>
            </button>
          </div>
        </div>

        <div className="div-5">
          <div className="div-6">
            <img src={bean3} alt="Indonesian coffe beans" className="img-1" />
          </div>

          <span className="span-1">$ 3.99</span>
          <h3 className="h3-1">Indonesian coffe beans</h3>
          <p className="p-2">
            Coffee that's always you handle your own the way you like.
          </p>

          <div className="div-7">
            <div className="div-8">
              <span className="span-2">1</span>
              <div className="div-9">
                <button className="button-3">+</button>
                <button className="button-4">-</button>
              </div>
            </div>

            <button className="button-5">
              <span className="span-3">Get Delivery</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CofeCards;
