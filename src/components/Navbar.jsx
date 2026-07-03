import { AppBar, Toolbar, Typography, Container } from "@mui/material";

const Navbar = () => {
  return (
    <AppBar
      position="sticky"
      sx={{
        background: "rgba(7, 10, 19, 0.75)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
        boxShadow: "none",
        top: 0,
        zIndex: 1100,
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ justifyContent: "space-between", minHeight: "70px" }}>
          <Typography
            variant="h5"
            component="div"
            sx={{
              fontWeight: 800,
              display: "flex",
              alignItems: "center",
              gap: "8px",
              cursor: "pointer",
            }}
          >
            <span style={{ fontSize: "26px" }}>🎬</span>
            <span
              style={{
                background: "linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                letterSpacing: "1px",
              }}
            >
              Movies
            </span>
          </Typography>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;