import {
  Box,
  Typography,
  IconButton,
  TextField,
  Button,
  Link,
} from "@mui/material";

import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import { Link as RouterLink } from "react-router-dom";

function Login() {
  return (
    <Box
      className="auth-page"
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        backgroundImage:
          "linear-gradient(rgba(10,20,35,0.2), rgba(10,20,35,0.25)), url('/your-background.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <Box
        component="header"
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          px: 2,
          py: 2,
        }}
      >
        <Typography variant="h4" component="div">
          Job Tracker
        </Typography>

        <IconButton aria-label="Change appearance mode">
          <DarkModeOutlinedIcon />
        </IconButton>
      </Box>

      <Box
        component="main"
        sx={{
          display: "flex",
          flex: 1,
          width: "100%",
          flexDirection: {
            xs: "column",
            md: "row",
          },
        }}
      >
        <Box
          component="section"
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            width: {
              xs: "100%",
              md: "50%",
            },
            px: {
              xs: 3,
              sm: 5,
              md: 8,
            },
            py: {
              xs: 5,
              md: 0,
            },
            gap: 2,
            border: "5px solid yellow",
          }}
        >
          <Typography
            variant="h2"
            fontWeight={700}
            sx={{
              fontSize: {
                xs: "2.5rem",
                md: "4rem",
              },
              maxWidth: 600,
            }}
          >
            Your job search,
            <br />
            organized beautifully.
          </Typography>

          <Typography
            variant="h5"
            sx={{
              maxWidth: 560,
              lineHeight: 1.6,
            }}
          >
            Track applications, tailor resumes, and stay focused on the opportunities
            that matter.
          </Typography>

          <Typography
            component="blockquote"
            sx={{
              m: 0,
              mt: 3,
              maxWidth: 520,
              fontStyle: "italic",
              fontSize: "1.1rem",
            }}
          >
            “Success is the sum of small efforts, repeated day in and day out.”
          </Typography>
        </Box>

        <Box
          component="section"
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            width: {
              xs: "100%",
              md: "50%",
            },
            px: 3,
            py: 5,
            border: "5px solid blue",
          }}
        >
          <Box
            className="login-card"
            sx={{
              width: "100%",
              maxWidth: 420,
              p: 4,
              borderRadius: 5,

              background: "rgba(255, 255, 255, 0.18)",
              backdropFilter: "blur(22px)",
              WebkitBackdropFilter: "blur(22px)",

              border: "1px solid rgba(255, 255, 255, 0.25)",

              boxShadow:
                "0 20px 60px rgba(0, 0, 0, 0.20)",
            }}
          >
            <Typography variant="h4" component="h1">
              Welcome back
            </Typography>

            <Box
              component="form"
              aria-label="Login form"
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 2,
                mt: 3,
              }}
            >
              <TextField
                label="Email"
                name="email"
                type="email"
                autoComplete="email"
                fullWidth
              />

              <TextField
                label="Password"
                name="password"
                type="password"
                autoComplete="current-password"
                fullWidth
              />

              <Button type="submit" variant="contained" fullWidth>
                Sign in
              </Button>
            </Box>

            <Typography sx={{ mt: 2, textAlign: "center" }}>
              New to Job Tracker?{" "}
              <Link component={RouterLink} to="/register">
                Create an account
              </Link>
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default Login;