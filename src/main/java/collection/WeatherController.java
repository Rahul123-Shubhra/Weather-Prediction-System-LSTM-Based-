package collection;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

import java.util.Map;

@RestController
public class WeatherController {
    private final RestTemplate restTemplate = new RestTemplate();
    private final String PYTHON_API = "http://localhost:8000";

    @PostMapping("/rain")
    public ResponseEntity<?> predictRain(@RequestBody Map<String, Double> data) {
        String url = PYTHON_API + "/rain";
        return ResponseEntity.ok(restTemplate.postForObject(url, data, Object.class));
    }

    @GetMapping("/forecast")
    public ResponseEntity<?> forecast() {
        String url = PYTHON_API + "/forecast";
        return ResponseEntity.ok(restTemplate.getForObject(url, Object.class));
    }
}
