import React from "react";
import style from "./singlePost.module.css";
import pic from "../../assest/images/tech.jpg";
import { useState } from "react";
export default function Post() {
  const [reportActive, setReportActive] = useState(false);
  console.log(reportActive);
  return (
    <div className={style.postWrapper}>
      <div className={style.post}>
        <div className={style.description}>
          <div className={style.img}>
            <img src={pic} alt="" />
          </div>
          <div className={style.info}>
            <div className={style.title}>
              Lorem ipsum dolor sit amet consectetur adipiscing elit
            </div>
            <div className={style.details}>
              <div className={style.leftSide}>
                <div className={style.autor}>autor : rezadd43</div>
                <div className={style.date}>published date : 3 day ago</div>
                <div className={style.tags}>tags : #game #fun # chees</div>
              </div>
              <div className={style.rightSide}>
                <div className={style.like}>
                  <i className={` ${style.likeIcon} fa-solid fa-heart`}></i>

                  <p className={style.likesNumber}>1250</p>
                </div>
              </div>
            </div>
            <div className={style.report}>
              <p onClick={() => setReportActive(!reportActive)}>report</p>
              <form
                style={reportActive ? { display: "flex" } : { display: "none" }}
              >
                <input
                  className={style.reportInput}
                  type="text"
                  name=""
                  id=""
                />
                <button type="submit">send</button>
              </form>
            </div>
          </div>
        </div>
        <div className={style.story}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur
          cursus cursus ipsum, interdum ultricies elit pretium nec. Nulla
          vestibulum diam vel interdum dictum. Nunc iaculis tempus urna eget
          elementum. Nullam sollicitudin neque aliquam dolor vehicula, quis
          lacinia diam euismod. Nulla erat risus, vestibulum ac condimentum
          eget, vulputate sed nisl. Duis sodales maximus turpis, eget auctor
          nisl pretium non. Sed vulputate efficitur sem et pellentesque. Ut ac
          sem vel risus ornare rhoncus. Nam molestie ex vitae sapien tincidunt
          mattis. Suspendisse sed urna eu augue laoreet iaculis id ac sem.
          Integer suscipit, sapien in blandit ullamcorper, mauris mi feugiat
          odio, consectetur dictum tellus elit quis sapien. Duis dictum turpis
          quis vehicula porttitor. Integer hendrerit sodales dolor, ut pulvinar
          elit egestas sit amet. Curabitur sed posuere justo. Quisque commodo
          imperdiet elit, id hendrerit dui maximus vitae. Duis sed neque at
          purus venenatis condimentum. Maecenas dignissim vehicula pretium.
          Donec varius accumsan feugiat. Fusce ante libero, convallis sit amet
          consectetur in, vestibulum ut urna. Phasellus scelerisque massa nisl,
          a convallis risus convallis a. Donec dictum neque vitae dapibus porta.
          Sed vehicula libero at nisl suscipit, vitae imperdiet ante dictum.
          Aenean eros urna, interdum eu ultricies viverra, porttitor id turpis.
          Praesent suscipit non urna ac pellentesque. Mauris condimentum, metus
          sit amet consectetur posuere, est justo condimentum tellus, in
          pharetra diam risus sed ante. Interdum et malesuada fames ac ante
          ipsum primis in faucibus. Nam non odio at neque placerat feugiat ac
          vitae felis. Aliquam id aliquam turpis. Nunc iaculis, lacus at
          malesuada faucibus, leo enim volutpat massa, a sodales urna felis quis
          nisi. Duis eleifend, orci eu aliquet suscipit, orci tortor consectetur
          leo, vitae tempor velit magna in leo. Aliquam erat volutpat. Donec
          lacinia fermentum orci eget tristique. Suspendisse vehicula vestibulum
          cursus. Quisque interdum in nunc a posuere. Curabitur dapibus odio
          vitae vulputate finibus. Aenean porttitor semper odio, id rutrum sem.
          In in justo mollis, pretium nunc eu, pulvinar felis. Aliquam erat
          volutpat. Fusce rutrum lacinia ante, vel cursus odio consectetur non.
          Nullam vitae facilisis odio. Nullam tempor sollicitudin massa, aliquet
          pretium nulla dignissim vel. Etiam dignissim auctor est, in vehicula
          ligula fringilla sed. Sed sed diam ut est pretium hendrerit. Morbi
          scelerisque pellentesque ante, ut dapibus lacus placerat quis. Duis
          dapibus, ipsum sed dapibus iaculis, tortor leo tristique quam,
          vestibulum accumsan tortor nisl in massa. Quisque pulvinar eros ut
          orci tristique, id sollicitudin augue sollicitudin. Nulla tellus nisl,
          rutrum sed fermentum sit amet, congue sit amet tortor. Pellentesque
          gravida fringilla erat, vestibulum imperdiet lacus ornare nec. Nullam
          a justo faucibus, tristique mi a, dictum sapien. In in luctus lacus.
          Integer condimentum sed risus fermentum tincidunt. Orci varius natoque
          penatibus et magnis dis parturient montes, nascetur ridiculus mus.
          Integer faucibus faucibus arcu, non maximus lectus condimentum ac.
          Interdum et malesuada fames ac ante ipsum primis in faucibus. Aenean
          finibus lectus id lectus aliquet finibus. Quisque faucibus dolor eros.
          Sed non augue condimentum, faucibus metus maximus, rhoncus magna. Sed
          ipsum erat, dapibus quis est in, suscipit posuere tellus. Duis semper
          varius risus a suscipit. Proin imperdiet, eros at ornare suscipit,
          elit purus vulputate eros, sed feugiat quam quam et diam. Pellentesque
          viverra felis vitae condimentum ornare. Cras dignissim augue finibus
          risus vehicula tempor. Sed eu imperdiet ligula. Mauris eleifend tempus
          est ac rutrum. Aliquam ut sem interdum, efficitur arcu blandit, congue
          ante. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices
          posuere cubilia curae; Aliquam sollicitudin dignissim placerat. Cras
          at ullamcorper justo. Nulla facilisi. Mauris posuere dignissim enim
          quis ornare. Phasellus sit amet neque eu ligula tristique iaculis.
          Donec pulvinar sapien lacus, eget feugiat tellus finibus ut. Nullam
          vestibulum lorem a accumsan finibus. Quisque vulputate tincidunt orci
          eu rutrum. Morbi pellentesque sodales diam, sit amet accumsan tortor
          semper ac. Nullam non velit massa. Cras non facilisis nunc.
          Pellentesque auctor nisi sollicitudin, mollis dolor bibendum, lacinia
          mauris. Curabitur tincidunt tellus molestie iaculis iaculis. Curabitur
          consequat purus a vestibulum accumsan. Cras ut augue tempus, interdum
          risus vitae, viverra ex. Fusce malesuada aliquam purus non ultrices.
          Aliquam erat volutpat. Donec a eros diam. Morbi pretium fermentum
          placerat. Sed viverra est sit amet gravida fringilla. Aliquam urna
          lacus, convallis faucibus ultricies vitae, congue ac massa. Maecenas
          dapibus a metus ac hendrerit. Morbi eget scelerisque sem, egestas
          porttitor massa. Nullam non neque pellentesque, gravida ante vel,
          aliquet metus. Duis vitae ante eget leo convallis gravida. Aenean
          ornare fermentum facilisis. Cras ac odio non nulla pulvinar placerat.
          Maecenas in ullamcorper purus. Fusce lobortis lacus rutrum, aliquam
          nisi sit amet, rutrum dui. Vivamus convallis feugiat leo, ut laoreet
          augue volutpat ac. Etiam ut dignissim nisi. Ut sapien orci, placerat
          ut sem sed, vestibulum ultricies lacus. Vivamus scelerisque tempor
          nulla, et luctus lectus vulputate vitae. Ut eget tincidunt urna.
          Quisque at rhoncus enim, et tristique nisi. Integer malesuada enim a
          varius cursus. Vivamus sapien ex, commodo vitae feugiat sit amet,
          luctus vel purus. Mauris sed ligula id orci mattis aliquam sit amet a
          risus. Nunc tellus sapien, ullamcorper non suscipit ac, malesuada et
          lorem.
        </div>
        <div className={style.visit}>
          <p>2341</p>
          <i class="fa-regular fa-eye"></i>
        </div>
      </div>
    </div>
  );
}
