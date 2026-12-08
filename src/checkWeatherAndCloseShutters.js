The script never closed the shutters. This PR fixes it:

- AccuWeather current conditions returns an array, so `data.HasPrecipitation` was always undefined: read `data[0]` instead
- `closeShutters` looped over `CONFIG.rollers.shutters`, which doesn't exist: use `CONFIG.shutters.length`
- The device URL had no `http://` and no `/`: now `http://<ip>/roller/0?go=close` (`go=close` instead of `roller_pos=100`, which on Shelly 2.5 should mean fully open)
- Added the missing `&` before `language=it-it`
- Handle HTTP errors instead of crashing on an undefined response
- Stop printing the request URL, which contains the API key

Not yet tested on a real Shelly device.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
