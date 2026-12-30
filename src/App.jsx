import "./App.css";
import { createTheme, ThemeProvider } from "@mui/material";
import { useEffect, useState } from "react";
import i18n from "./i18n";

// EXTERNAL LIBRARIES
import moment from "moment/min/moment-with-locales";
moment.locale("ar");
import { useTranslation } from "react-i18next";

// REDUX IMPORT
import { useDispatch, useSelector } from "react-redux";
import { fetchWeather } from "./weatherApiSlice";

// MATERIAL UI COMPONENTS
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import CloudIcon from "@mui/icons-material/Cloud";
import CircularProgress from "@mui/material/CircularProgress";

const theme = createTheme({
  typography: {
    fontFamily: "ElMessiri, sans-serif",
  },
});

function App() {
  const weather = useSelector((state) => state.weather.weather);
  const isLoading = useSelector((state) => state.weather.isLoading);
  console.log("weather isLoading value is: ", isLoading);
  const dispatch = useDispatch();
  const { t, i18n } = useTranslation();

  const [dateAndTime, setDateAndTime] = useState(
    moment().format("MMMM dddd Do YYYY, h:mm:ss a"),
  );
  const [language, setLanguage] = useState("ar");

  function handleLanguageClick() {
    if (language === "ar") {
      setLanguage("en");
      i18n.changeLanguage("en");
      moment.locale("en");
    } else {
      setLanguage("ar");
      i18n.changeLanguage("ar");
      moment.locale("ar");
    }
    setDateAndTime(moment().format("MMMM dddd Do YYYY, h:mm:ss a"));
  }

  const direction = language === "ar" ? "rtl" : "ltr";
  useEffect(() => {
    i18n.changeLanguage(language);
  }, []);

  useEffect(() => {
    dispatch(fetchWeather());
  }, []);

  return (
    <div className="App">
      <ThemeProvider theme={theme}>
        <Container maxWidth="sm">
          {/* CONTENT CONTAINER */}
          <div
            style={{
              height: "100vh",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              direction: "rtl",
              flexDirection: "column",
            }}
          >
            {/* CARD */}
            <div
              style={{
                backgroundColor: "#1d345b5c",
                padding: "15px",
                borderRadius: "15px",
                boxShadow: "0px 11px 1px rgba(0, 0, 0, 0.05)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                width: "100%",
              }}
            >
              {/* CONTENT */}
              <div style={{ width: "100%" }}>
                {/* CITY & TIME */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "end",
                  }}
                  dir={direction}
                >
                  <Typography
                    variant="h1"
                    sx={{
                      fontWeight: 400,
                      fontSize: "60px",
                      marginRight: "20px",
                    }}
                  >
                    {t("Irbid")}
                  </Typography>
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 400, marginLeft: "20px" }}
                  >
                    {dateAndTime}
                  </Typography>
                </div>
                {/* === CITY & TIME === */}

                <hr />

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-around",
                    alignItems: "center",
                    direction: direction,
                  }}
                >
                  {/* DEGREE & DESCRIPTION */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-around",
                      alignItems: "center",
                    }}
                  >
                    {/* TEMP */}
                    <div>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <Typography
                          variant="h1"
                          sx={{
                            fontWeight: 500,
                            fontSize: "100px",
                          }}
                          style={{ textAlign: "right" }}
                        >
                          {isLoading ? (
                            <CircularProgress
                              aria-label="Loading…"
                              sx={{ color: "white" }}
                            />
                          ) : (
                            weather.degree
                          )}
                        </Typography>

                        {/* TODO: TEMP IMAGE */}
                        <img
                          src={`https://openweathermap.org/payload/api/media/file/${weather.icon}.png`}
                        ></img>
                      </div>
                      {/* MIN & MAX */}
                      <div>
                        <Typography>{t(weather.description)}</Typography>
                        <Typography>
                          {t("max")}: {weather.max} | {t("min")}: {weather.min}
                        </Typography>
                      </div>
                      {/* === MIN  & MAX === */}
                    </div>
                    {/* === TEMP === */}
                  </div>
                  {/* === DEGREE & DESCRIPTION === */}
                  {/* API Image */}
                  <div>
                    <CloudIcon sx={{ fontSize: "180px" }} />
                  </div>
                  {/* === API Image === */}
                </div>
              </div>
              {/* === CONTENT === */}
            </div>
            {/* === CARD === */}

            {/* TRANSLATION CONTAINER */}
            <div
              style={{
                display: "flex",
                justifyContent: "end",
                color: "white",
                marginTop: "15px",
                width: "100%",
                direction: direction,
              }}
            >
              <Button
                style={{ color: "white" }}
                variant="text"
                onClick={handleLanguageClick}
              >
                {language === "ar" ? "إنجليزي" : "Arabic"}
              </Button>
            </div>
            {/* === TRANSLATION CONTAINER === */}
          </div>
          {/* === CONTENT CONTAINER === */}
        </Container>
      </ThemeProvider>
    </div>
  );
}

export default App;
