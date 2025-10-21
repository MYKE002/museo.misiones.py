document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("info-modal");
  const modalTitle = document.getElementById("modal-title");
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabContents = document.querySelectorAll(".tab-content");
  const closeBtn = document.querySelector(".close-btn");

  // === CONTENIDO DE LOS MODELOS ===
  const modelsData = {
    "san-antonio": {
      title: "San Antonio de Padua",
      spanish: `
        <p><strong>Atribuido a José Brasanelli</strong><br>
        Activo en las Misiones Jesuiticas Guaraníes de 1691 a 1728<br>
        Madera dorada y policromada</p>
        <p><strong>Historia:</strong><br> 
        Está considerado uno de los más grandes predicadores de todos los tiempos San Antonio nació en el año 1195 en Lisboa, pero fue en Padua, Italia donde pasó los últimos años de su vida.<br>
        San Antonio, es el patrono de Portugal, que a partir del Siglo XVI difundió su culto a todo el mundo.<br>
        Hoy es uno de los santos más populares y se lo invoca prácticamente para todo.<br></p>
        <p><strong>Iconografía</strong><br>
        Viste el sencillo hábito color oscuro de la Orden franciscana con el cordón anudado y en su mano derecha, una azucena, símbolo de pureza.<br><br>
        <audio controls><source src="info_audios/santo_antonio_es.mp3" type="audio/mpeg"></audio>
      `,
      portuguese: `
        <p><strong>Atribuido a José Brasanelli</strong><br>
        Activo en las Misiones Jesuiticas Guaranies de 1691 a 1728<br> 
        Madera dorada y policromada</p>
        <p><strong>Historia:</strong><br> 
        Ele é considerado um dos maiores pregadores de todos os tempos Santo Antônio. Ele nasceu em 1195 em Lisboa, mas foi em Pádua, na Itália, que passou os últimos anos de sua vida.<br>
        Santo Antônio é o padroeiro de Portugal, que espalhou seu culto pelo mundo a partir do século XVI.<br>
        Hoje ele é um dos santos mais populares e é invocado para praticamente tudo.<br></p>
        <p><strong>Iconografia</strong><br>
        Ele veste o hábito simples, de cor escura, da Ordem Franciscana, com um cordão com nós e, na mão direita, um lírio, símbolo de pureza.<br><br>
        <audio controls><source src="info_audios/santo_antonio_pt.mp3" type="audio/mpeg"></audio>
      `,
      english: `
        <p><strong>Attributed to José Brasanelli</strong><br>
        Active in the Jesuit-Guaraní Missions from 1691 to 1728<br> 
        Gilded and polychromed wood</p>
        <p><strong>History:</strong><br> 
        He is considered one of the greatest preachers of all time.<br>
        Saint Anthony was born in 1195 in Lisbon, but it was in Padua, Italy, where he spent the last years of his life.<br>
        Saint Anthony is the patron saint of Portugal, and from the 16th century onwards, his devotion spread throughout the world.<br>
        Today he is one of the most popular saints and is invoked practically for everything.<br></p>
        <p><strong>Iconography</strong><br>
        He wears the simple dark habit of the Franciscan Order, with a knotted cord, and in his right hand he holds a lily, a symbol of purity.<br><br>
        <audio controls><source src="info_audios/santo_antonio_en.mp3" type="audio/mpeg"></audio>
      `
    },

    "santa-ana": {
      title: "Santa Ana Maestra",
      spanish: `
        <p><strong>Escultor anónimo de las Misiones Jesuíticas Guaraníes</strong><br>
        Madera dorada y policromada - Siglo XVIII</p>
        <p><strong>Historia:</strong><br>
        Ana fue la madre de la Virgen María y abuela de Jesús. Su figura fue objeto de gran devoción en las reducciones jesuíticas. 
        La imagen de Santa Ana Maestra representa a Ana enseñando a leer a la joven María, simbolizando la transmisión de la fe y la sabiduría a las nuevas generaciones. 
        Se recuerda en especial el encuentro de Ana con Joaquín en la Puerta Dorada de Jerusalén, que fue interpretado como el anuncio de la concepción de María.</p><br><br>
        <p><strong>Iconografía:</strong><br>
        Generalmente se representa a Santa Ana con un libro abierto en las manos, enseñando a la Virgen niña. 
        La talla de Santa Ana Maestra es una de las más conocidas en el arte sacro de las Misiones Jesuíticas, 
        mostrando una expresión serena y una postura que transmite enseñanza y ternura.</p>

        <audio controls>
          <source src="info_audios/santa_ana_es.mp3" type="audio/mpeg">
        </audio>
      `,

      portuguese: `
        <p><strong>Escultor anônimo das Missões Jesuíticas Guarani</strong><br>
        Madeira dourada e policromada - século XVIII</p>

        <p><strong>História:</strong><br>
        Ana foi a mãe da Virgem Maria e avó de Jesus. Sua figura foi objeto de grande devoção nas reduções jesuíticas. 
        A imagem de Santa Ana Mestra representa Ana ensinando Maria a ler, simbolizando a transmissão da fé e da sabedoria às novas gerações. 
        É lembrado especialmente o encontro de Ana com Joaquim no Portão Dourado em Jerusalém, interpretado como o anúncio da concepção de Maria.</p>

        <p><strong>Iconografia:</strong><br>
        Geralmente Santa Ana é representada com um livro aberto nas mãos, ensinando a Virgem menina. 
        A escultura de Santa Ana Mestra é uma das mais conhecidas na arte sacra das Missões Jesuíticas, 
        mostrando uma expressão serena e uma postura que transmite ensino e ternura.</p>

        <audio controls>
          <source src="info_audios/santa_ana_pt.mp3" type="audio/mpeg">
        </audio>
      `,

      english: `
        <p><strong>Anonymous sculptor from the Jesuit-Guaraní Missions</strong><br>
        Gilded and polychromed wood – 18th Century</p>

        <p><strong>History:</strong><br>
        Anne was the mother of the Virgin Mary and grandmother of Jesus. Her figure was the object of great devotion in the Jesuit reductions. 
        The image of Saint Anne the Teacher represents Anne teaching the young Mary to read, symbolizing the transmission of faith and wisdom to new generations. 
        She is especially remembered for her meeting with Joachim at the Golden Gate of Jerusalem, interpreted as the announcement of Mary’s conception.</p>

        <p><strong>Iconography:</strong><br>
        Saint Anne is usually depicted holding an open book, teaching the young Virgin. 
        The sculpture of Saint Anne the Teacher is one of the most well-known in the sacred art of the Jesuit Missions, 
        with a serene expression and a posture that conveys teaching and tenderness.</p>

        <audio controls>
          <source src="info_audios/santa_ana_en.mp3" type="audio/mpeg">
        </audio>
      `
    },

      "cristo-cruz": {
        title: "Cristo con la Cruz",
        spanish: `
          <p><strong>Escultor anónimo de las Misiones Jesuíticas Guaraníes</strong><br>
          Madera policromada - Siglo XVII</p>
          <p><strong>Historia:</strong><br>
          Abandonado por sus discípulos, y por quienes debían defenderlo y ante la mirada temerosa de la multitud, 
          los soldados romanos obligan a Jesús a que lleve su propia cruz hasta el lugar de su ejecución</p>
          <p><strong>Iconografía:</strong><br>
          Esta imagen respeta las convenciones tradicionales: Un Cristo sereno, doblado por el peso de la cruz, 
          que en esta representación se ha perdido, muestra en su rostro pensativo las heridas de las torturas a
          las que fue sometido, mostrando una expresión serena y una postura que transmite enseñanza y ternura.</p>

          <audio controls>
            <source src="info_audios/cristo_es.mp3" type="audio/mpeg">
          </audio>
        `,

        portuguese: `
          <p><strong>Escultor anônimo das Missões Jesuíticas Guarani</strong><br>
          Madeira policromada - século XVII</p>

          <p><strong>História:</strong><br>
          Abandonado pelos seus discípulos e por aqueles que deveriam defendê-lo, e diante do olhar temeroso da multidão, 
          os soldados romanos obrigam Jesus a carregar a sua própria cruz até o local da sua execução.</p>

          <p><strong>Iconografia:</strong><br>
          Esta imagem respeita as convenções tradicionais:<br>
          Um Cristo sereno, curvado sob o peso da cruz, que se perdeu nesta representação, mostra em seu rosto pensativo as feridas da tortura 
          a que foi submetido.</p>

          <audio controls>
            <source src="info_audios/cristo_pt.mp3" type="audio/mpeg">
          </audio>
        `,

        english: `
          <p><strong>Anonymous sculptor from the Jesuit-Guaraní Missions</strong><br>
          Polychromed wood – 17th Century</p>

          <p><strong>History:</strong><br>
          Abandoned by his disciples, and by those who should have defended him,
          and before the fearful gaze of the crowd, the Roman soldiers forced Jesus
          to carry his own cross to the place of his execution.</p>

          <p><strong>Iconography:</strong><br>
          This image follows the traditional conventions:<br>
          A serene Christ, bent under the weight of the cross, which in this representation has been lost,
          shows on his thoughtful face the wounds of the tortures to which he was subjected.</p>

          <audio controls>
            <source src="info_audios/cristo_en.mp3" type="audio/mpeg">
          </audio>
        `
      }, 

      "cristo-resucitado": {
    title: "Cristo Resucitado",
    spanish: `
      <p><strong>Escultor anónimo de las Misiones Jesuíticas Guaraníes</strong><br>
      Madera policromada - Siglo XVIII</p>

      <p><strong>Historia:</strong><br>
      Jesús de Nazaret es la figura central del Cristianismo. El creyente reconoce en Él al Mesías esperado por el pueblo judío, salvador y redentor del género humano, Hijo de Dios, maestro y modelo de vida.<br>
      Aun hoy, la representación de su sacrificio en la cruz es la imagen más difundida y el símbolo que identifica y une a toda la Cristiandad por encima de cualquier particularidad.<br>
      Todo el arte cristiano se desarrolla en torno a la vida y figura de Jesucristo.<br>
      Durante el periodo de las Misiones jesuíticas, que en nuestro país abarca los siglos XVII y XVIII, los sacerdotes de la Compañía de Jesús introdujeron en el Paraguay el arte barroco europeo, surgido por influjo de la Contrarreforma católica y que se valió del poder sugestivo de las imágenes para apoyar la evangelización y exaltar la oración.<br>
      En los talleres misioneros, los artistas guaraníes desarrollaron una interpretación local, sincrética y sintética, del repertorio iconográfico propuesto por los religiosos, con una predilección especial por la representación escultórica de Jesús Resucitado, vencedor de la muerte.</p>

      <p><strong>Iconografía:</strong><br>
      Esta representación de Cristo Resucitado, glorioso y triunfante, se desarrolla a partir del Siglo XV y deriva del Cristo Pantocrátor bizantino.<br>
      Sobre una peana de nubes que representa al Cielo, con aureola de rayos en su cabeza, portando su cruz como un cetro y estandarte, Cristo bendice a toda la Humanidad.</p>

      <audio controls>
        <source src="info_audios/cristo_resucitado_es.mp3" type="audio/mpeg">
      </audio>
    `,

    portuguese: `
      <p><strong>Escultor anônimo das Missões Jesuíticas Guarani</strong><br>
      Madeira policromada - século XVIII</p>

      <p><strong>História:</strong><br>
      Jesus de Nazaré é a figura central do cristianismo. Os fiéis reconhecem nele o Messias esperado pelo povo judeu, salvador e redentor da humanidade, Filho de Deus, mestre e modelo de vida.<br>
      Ainda hoje, a representação do seu sacrifício na cruz é a imagem mais difundida e o símbolo que identifica e une todo o cristianismo, para além de qualquer particularidade.<br>
      Toda a arte cristã se desenvolve em torno da vida e da figura de Jesus Cristo.<br>
      Durante o período das Missões Jesuíticas, que em nosso país abrangeu os séculos XVII e XVIII, os padres da Companhia de Jesus introduziram a arte barroca europeia no Paraguai. Esta arte surgiu sob a influência da Contrarreforma Católica e utilizou o poder evocativo das imagens para apoiar a evangelização e exaltar a oração.<br>
      Nas oficinas missionárias, os artistas guaranis desenvolveram uma interpretação local, sincrética e sintética do repertório iconográfico proposto pelos líderes religiosos, com especial predileção pela representação escultórica de Jesus Ressuscitado, vencedor da morte.</p>

      <p><strong>Iconografia:</strong><br>
      Esta representação de Cristo Ressuscitado, glorioso e triunfante, data do século XV e deriva do Cristo Pantocrator bizantino.<br>
      Sobre um pedestal de nuvens representando o Céu, com um halo de raios sobre a cabeça e carregando sua cruz como cetro e estandarte, Cristo abençoa toda a humanidade.</p>

      <audio controls>
        <source src="info_audios/cristo_resucitado_pt.mp3" type="audio/mpeg">
      </audio>
    `,

    english: `
      <p><strong>Anonymous sculptor from the Jesuit-Guaraní Missions</strong><br>
      Polychromed wood – 18th Century</p>

      <p><strong>History:</strong><br>
      Jesus of Nazareth is the central figure of Christianity. Believers recognize in Him the Messiah awaited by the Jewish people, savior and redeemer of humankind, Son of God, teacher, and model of life.<br>
      Even today, the representation of His sacrifice on the cross is the most widespread image and the symbol that identifies and unites all of Christendom beyond any particular distinction.<br>
      All Christian art revolves around the life and figure of Jesus Christ.<br>
      During the period of the Jesuit Missions, which in our country spanned the 17th and 18th centuries, the priests of the Society of Jesus introduced European Baroque art into Paraguay. This style, which emerged under the influence of the Catholic Counter-Reformation, relied on the suggestive power of images to support evangelization and exalt prayer.<br>
      In the mission workshops, Guaraní artists developed a local, syncretic, and synthetic interpretation of the iconographic repertoire proposed by the missionaries, with a special preference for the sculptural representation of the Resurrected Christ, the conqueror of death.</p>

      <p><strong>Iconography:</strong><br>
      This representation of the Resurrected Christ, glorious and triumphant, developed from the 15th century and derives from the Byzantine Christ Pantocrator.<br>
      Standing upon a base of clouds symbolizing Heaven, with a halo of rays around His head, carrying His cross like a scepter and standard, Christ blesses all Humanity.</p>

      <audio controls>
        <source src="info_audios/cristo_resucitado_en.mp3" type="audio/mpeg">
      </audio>
    `
  },

  "reloj-solar": {
  title: "Reloj Solar",
  spanish: `
    <p><strong>Ubicación:</strong><br>
    Museo Diocesano de Arte Jesuítico-Guaraní de San Ignacio Guazú</p>

    <p><strong>Historia:</strong><br>
    En el museo, además de las valiosas esculturas y objetos litúrgicos de las antiguas reducciones, se conserva un reloj solar de piedra, ubicado en el patio del edificio. Esta pieza, de apariencia sencilla pero cargada de significado histórico, servía para medir el paso del tiempo mediante la sombra proyectada por su gnomon o aguja, siguiendo un sistema introducido por los jesuitas en las comunidades guaraníes.<br>
    El reloj solar simboliza la importancia de la organización del tiempo dentro de las reducciones, donde las jornadas de trabajo, oración y educación estaban cuidadosamente estructuradas. Más allá de su función práctica, constituye un testimonio del encuentro entre la ciencia europea y la vida cotidiana guaraní, integrándose hoy como un elemento más del patrimonio cultural que resguarda el museo.<br>
    Históricamente, este tipo de instrumentos fue introducido por los jesuitas durante los siglos XVII y XVIII, en el marco de las reducciones, como parte de su labor de organización social y evangelización. Para los días nublados o lluviosos, cuando el sol no podía marcar las horas, también se fabricaron relojes de cuerda, más sofisticados, asegurando una medición constante del tiempo en la comunidad.</p>

    <p><strong>Descripción:</strong><br>
    Se trata de un reloj de piedra tallada, de diseño sencillo y robusto. Consiste en una base horizontal con marcas horarias sobre las que el gnomon proyecta su sombra, permitiendo indicar la hora según la posición del sol. Aunque hoy cumple principalmente un papel expositivo, aún mantiene su carácter funcional en días soleados.</p>

    <audio controls>
      <source src="info_audios/reloj_solar_es.mp3" type="audio/mpeg">
    </audio>
  `,

  portuguese: `
    <p><strong>Localização:</strong><br>
    Museu Diocesano de Arte Jesuítico-Guarani de San Ignacio Guazú</p>

    <p><strong>História:</strong><br>
    No museu, além das valiosas esculturas e objetos litúrgicos das antigas reduções, conserva-se um relógio solar de pedra, localizado no pátio do edifício. Esta peça, de aparência simples, mas rica em significado histórico, servia para medir a passagem do tempo através da sombra projetada pelo seu gnômon ou agulha, seguindo um sistema introduzido pelos jesuítas nas comunidades guaranis.<br>
    O relógio solar simboliza a importância da organização do tempo dentro das reduções, onde os dias de trabalho, oração e educação eram cuidadosamente estruturados. Para além da sua função prática, constitui um testemunho do encontro entre a ciência europeia e a vida cotidiana guarani, integrando-se hoje como um elemento do patrimônio cultural preservado pelo museu.<br>
    Historicamente, este tipo de instrumento foi introduzido pelos jesuítas durante os séculos XVII e XVIII, no âmbito das reduções, como parte de seu trabalho de organização social e evangelização. Para os dias nublados ou chuvosos, quando o sol não podia marcar as horas, também se fabricavam relógios de corda, mais sofisticados, assegurando a medição constante do tempo na comunidade.</p>

    <p><strong>Descrição:</strong><br>
    Trata-se de um relógio de pedra esculpida, de design simples e robusto. Consiste em uma base horizontal com marcas horárias sobre as quais o gnômon projeta sua sombra, permitindo indicar a hora conforme a posição do sol. Embora hoje cumpra principalmente um papel expositivo, ainda mantém seu caráter funcional em dias ensolarados.</p>

    <audio controls>
      <source src="info_audios/reloj_solar_pt.mp3" type="audio/mpeg">
    </audio>
  `,

  english: `
    <p><strong>Location:</strong><br>
    Diocesan Museum of Jesuit-Guaraní Art, San Ignacio Guazú</p>

    <p><strong>History:</strong><br>
    At the museum, in addition to the valuable sculptures and liturgical objects from the former reductions, there is a stone sundial located in the courtyard of the building. This piece, simple in appearance yet rich in historical meaning, was used to measure the passage of time through the shadow cast by its gnomon or needle, following a system introduced by the Jesuits into the Guaraní communities.<br>
    The sundial symbolizes the importance of time organization within the reductions, where the days of work, prayer, and education were carefully structured. Beyond its practical function, it stands as a testimony to the encounter between European science and Guaraní daily life, and today it has become part of the cultural heritage preserved by the museum.<br>
    Historically, this type of instrument was introduced by the Jesuits during the 17th and 18th centuries, within the framework of the reductions, as part of their work of social organization and evangelization. For cloudy or rainy days, when the sun could not mark the hours, mechanical clocks, more sophisticated in design, were also made, ensuring a constant measurement of time within the community.</p>

    <p><strong>Description:</strong><br>
    It is a carved stone sundial of simple and robust design. It consists of a horizontal base with hourly marks over which the gnomon casts its shadow, indicating the time according to the position of the sun. Although today it serves mainly an exhibition role, it still retains its functional character on sunny days.</p>

    <audio controls>
      <source src="info_audios/reloj_solar_en.mp3" type="audio/mpeg">
    </audio>
  `
},

  "san-miguel": {
  title: "San Miguel",
  spanish: `
    <p><strong>Siglo XVII</strong><br>
    Estatuilla de madera tallada y policromada</p>

    <p><strong>Historia:</strong><br>
    Esta estatuilla de San Miguel estaba ubicada frente al retablo mayor del templo antiguo, del lado derecho.<br>
    Incompleto porque falta parte de su brazo izquierdo y sus atributos, San Miguel está representado en la misma posición –con la cabeza inclinada hacia la izquierda– que las otras dos estatuas conservadas en el museo. La túnica es ahuecada y las rodillas están desnudas. Lo que hace diferente esta estatua de las otras dos es su casco y los detalles florales de la ropa.<br>
    En los años 2005 y 2006 fue restaurada para resaltar los detalles y reavivar los colores.</p>

    <audio controls>
      <source src="info_audios/san_miguel_es.mp3" type="audio/mpeg">
    </audio>
  `,

  portuguese: `
    <p><strong>Século XVII</strong><br>
    Estatueta de madeira talhada e policromada</p>

    <p><strong>História:</strong><br>
    Esta estatueta de São Miguel estava localizada em frente ao altar-mor do antigo templo, do lado direito.<br>
    Incompleta, pois falta parte do seu braço esquerdo e atributos, São Miguel é representado na mesma posição –com a cabeça inclinada para a esquerda– que as outras duas estátuas preservadas no museu. A túnica é vazada e os joelhos estão nus. O que diferencia esta estátua das outras duas é o capacete e os detalhes florais das vestes.<br>
    Nos anos de 2005 e 2006, foi restaurada para destacar os detalhes e reviver as cores.</p>

    <audio controls>
      <source src="info_audios/san_miguel_pt.mp3" type="audio/mpeg">
    </audio>
  `,

  english: `
    <p><strong>17th Century</strong><br>
    Carved and polychrome wooden statuette</p>

    <p><strong>History:</strong><br>
    This statuette of San Miguel was located in front of the main altarpiece of the old temple, on the right-hand side.<br>
    Incomplete because part of his left arm and attributes are missing, San Miguel is depicted in the same position –with his head tilted to the left– as the other two statues preserved in the museum. The tunic is hollowed out and the knees are bare. What sets this statue apart from the other two is its helmet and the floral details of the clothing.<br>
    In 2005 and 2006 it was restored to highlight the details and revive the colors.</p>

    <audio controls>
      <source src="info_audios/san_miguel_en.mp3" type="audio/mpeg">
    </audio>
  `
},

    
  };

  function openModal(modelKey) {
    if (!modelsData[modelKey]) return;

      const data = modelsData[modelKey];
      modalTitle.textContent = data.title;

      tabContents.forEach(tab => {
        const lang = tab.id;
        tab.innerHTML = data[lang] || "<p>No hay información disponible en este idioma.</p>";
        tab.classList.remove("active");
      });

      // Activar español por defecto
      document.getElementById("spanish").classList.add("active");
      tabButtons.forEach(btn => btn.classList.remove("active"));
      document.querySelector(`.tab-btn[data-tab="spanish"]`).classList.add("active");

      modal.style.display = "flex";
  }

  // Cambio de pestañas
  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      tabContents.forEach(tab => {
        tab.classList.remove("active");
        if (tab.id === target) tab.classList.add("active");
        tab.querySelectorAll("audio").forEach(a => { a.pause(); a.currentTime = 0; });
      });
      tabButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  // Cerrar modal
  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
    tabContents.forEach(tab => tab.querySelectorAll("audio").forEach(a => a.pause()));
  });

  window.addEventListener("click", e => {
    if (e.target === modal) {
      modal.style.display = "none";
      tabContents.forEach(tab => tab.querySelectorAll("audio").forEach(a => a.pause()));
    }
  });

  // Botones "Más Información"
  document.querySelectorAll(".info-btn").forEach(btn => {
    btn.addEventListener("click", () => openModal(btn.dataset.model));
  });
});
