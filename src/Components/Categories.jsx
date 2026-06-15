function Categories() {
  return (
    <section style={styles.section}>
      <h2>Categories</h2>

      <div style={styles.container}>
        <div style={styles.card}>
          <h3>Skincare</h3>
        </div>

        <div style={styles.card}>
          <h3>Makeup</h3>
        </div>

        <div style={styles.card}>
          <h3>Hair Care</h3>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "50px",
    textAlign: "center",
  },

  container: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginTop: "30px",
  },

  card: {
    backgroundColor: "#f2f2f2",
    padding: "40px",
    width: "200px",
    borderRadius: "10px",
    fontSize: "20px",
    fontWeight: "bold",
  },
};

export default Categories;