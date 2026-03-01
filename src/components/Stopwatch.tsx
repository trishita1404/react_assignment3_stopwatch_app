import { useState, useRef } from "react";
import { Box, Button, Paper, Typography, Stack } from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PauseIcon from "@mui/icons-material/Pause";
import RestartAltIcon from "@mui/icons-material/RestartAlt";

const Stopwatch = () => {
  const [seconds, setSeconds] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  // store interval id without re-render
  const intervalRef = useRef<number | null>(null);

  const startTimer = () => {
    if (intervalRef.current !== null) return; // already running

    setIsRunning(true);

    intervalRef.current = window.setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
  };

  const pauseTimer = () => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsRunning(false);
  };

  const resetTimer = () => {
    pauseTimer();
    setSeconds(0);
  };

  // format HH:MM:SS
  const formatTime = (totalSeconds: number) => {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;

    return [hrs, mins, secs]
      .map((unit) => unit.toString().padStart(2, "0"))
      .join(":");
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      height="100vh"
      bgcolor="#f5f5f5"
    >
      <Paper elevation={4} sx={{ padding: 5, textAlign: "center", minWidth: 300 }}>
        <Typography variant="h4" mb={3}>
          Stopwatch
        </Typography>

        <Typography variant="h3" fontWeight="bold" mb={4}>
          {formatTime(seconds)}
        </Typography>

        <Stack direction="row" spacing={2} justifyContent="center">
          <Button
            variant="contained"
            color="success"
            startIcon={<PlayArrowIcon />}
            onClick={startTimer}
            disabled={isRunning}
          >
            Start
          </Button>

          <Button
            variant="contained"
            color="warning"
            startIcon={<PauseIcon />}
            onClick={pauseTimer}
            disabled={!isRunning}
          >
            Pause
          </Button>

          <Button
            variant="contained"
            color="error"
            startIcon={<RestartAltIcon />}
            onClick={resetTimer}
          >
            Reset
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
};

export default Stopwatch;