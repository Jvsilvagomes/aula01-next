import Image from "next/image";
import Link from "next/link";
import styles from "./about.module.css";

export default function AboutNext() {
  return (
    <main className={styles.container}>
      {/* Cabeçalho principal */}
      <header className={styles.header}>
        <span className={styles.badge}>Framework React</span>
        <h1 className={styles.title}>O que é o Next.js?</h1>
        <p className={styles.subtitle}>
          O framework padrão da indústria para criar aplicações web modernas, 
          rápidas e otimizadas para motores de busca (SEO).
        </p>
      </header>

      {/* Grid de Principais Recursos */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Principais Recursos</h2>
        <div className={styles.grid}>
          <div className={styles.card}>
            <div className={styles.cardIcon}>⚡</div>
            <h3>Server-Side Rendering (SSR)</h3>
            <p>
              Renderiza páginas no servidor a cada requisição, garantindo dados sempre atualizados e ótimo desempenho de SEO.
            </p>
          </div>

          <div className={styles.card}>
            <div className={styles.cardIcon}>📁</div>
            <h3>Roteamento Baseado em Arquivos</h3>
            <p>
              Crie rotas simplesmente adicionando pastas e arquivos (`page.jsx`). Sem necessidade de configurações complexas.
            </p>
          </div>

          <div className={styles.card}>
            <div className={styles.cardIcon}>🖼️</div>
            <h3>Otimização de Imagens</h3>
            <p>
              O componente `<Image />` redimensiona, otimiza e serve imagens no formato WebP/AVIF automaticamente.
            </p>
          </div>

          <div className={styles.card}>
            <div className={styles.cardIcon}>🔒</div>
            <h3>API Routes & Server Actions</h3>
            <p>
              Construa endpoints de backend e execute código direto no servidor sem precisar de um servidor separado.
            </p>
          </div>
        </div>
      </section>

      {/* Tabela Comparativa */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>React Puro vs. Next.js</h2>
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Recurso</th>
                <th>React (CSR)</th>
                <th>Next.js</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Renderização</strong></td>
                <td>Apenas no navegador (Client Side)</td>
                <td>Híbrida (SSR, SSG, ISR e CSR)</td>
              </tr>
              <tr>
                <td><strong>SEO</strong></td>
                <td>Desafiador (requer plugins)</td>
                <td>Excelente por padrão</td>
              </tr>
              <tr>
                <td><strong>Roteamento</strong></td>
                <td>Requer bibliotecas (ex: React Router)</td>
                <td>Nativo (App Router / Pages)</td>
              </tr>
              <tr>
                <td><strong>Performance</strong></td>
                <td>Carregamento inicial mais lento</td>
                <td>Otimizado e dividido por rota</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Botão de Ação */}
      <footer className={styles.footer}>
        <Link href="/" className={styles.backButton}>
          ← Voltar para a Home
        </Link>
      </footer>
    </main>
  );
}