import logo from "../../assets/logo-gray.svg"
import { FaTable, FaTextWidth, FaGripLines, FaListAlt, FaDiceSix, FaCalculator } from 'react-icons/fa';
import classes from "./Home.module.css"
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className={classes.home}>
      <header className={classes.header}>
        <div className={`${classes.headerTitle} flex justify-center align-center flex-column`}>
          <div className={classes.flex}>
            <h1 className={classes.h1}>DataSigma</h1>
            <img className={classes.logo} src={logo} alt="Logo do DataSigma" />
          </div>
          <p>Simplificando a Estatística... Escolha como deseja entrar com os dados:</p>
        </div>

        <div className={classes.inputOptions}>
          <div className={classes.paramsEst}>
            <div className={classes.agrupamentoDiscreto}>
              <span className={classes.subTitle}>Agrupamento Discreto</span>

              <Link to="/table" className={`table-input ${classes.inputOp}`}>
                <div className={classes.icon}>
                  <FaTable size={40} color="white" />
                </div>
                <span>Entrar dados com tabela</span>
              </Link>

              <Link to="/text" className={`table-input ${classes.inputOp}`}>
                <div className={classes.icon}>
                  <FaTextWidth size={40} color="white" />
                </div>
                <span>Entrar dados com texto</span>
              </Link>
            </div>

            <div className={classes.agrupamentoClasses}>
              <span className={classes.subTitle}>Agrupamento de Classes</span>

              <Link to="/class" className={`table-input ${classes.inputOp}`}>
                <div className={classes.icon}>
                  <FaGripLines size={40} color="white" />
                </div>
                <span>Entrar dados com classes</span>
              </Link>
            </div>

            <span className={classes.title}>Parâmetros Estatísticos</span>
          </div>

          <div className={classes.probability}>
            <Link to="/vac/uniform" className={`table-input ${classes.inputOp}`}>
              <div className={classes.icon}>
                <FaListAlt size={40} color="white" />
              </div>
              <span>Variáveis Aleatórias Contínuas (VAC)</span>
            </Link>

            <Link to="/vad/binomial" className={`table-input ${classes.inputOp}`}>
              <div className={classes.icon}>
                <FaDiceSix size={40} color="white" />
              </div>
              <span>Variáveis Aleatórias Discretas (VAD)</span>
            </Link>

            <div className={classes.title}>Probabilidade</div>
          </div>

          <div className={classes.linearRegression}>
            <Link to="/first-equation" className={`table-input ${classes.inputOpCustom}`}>
              <div className={classes.icon}>
                <FaCalculator size={40} color="white" />
              </div>
              <span>Equação do 1º Grau</span>
            </Link>

            <div className={classes.title}>Regressão Linear</div>
          </div>
        </div>
      </header>
    </div>
  );
};

export default Home;
