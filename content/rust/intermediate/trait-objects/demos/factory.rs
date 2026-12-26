trait Report {
    fn summary(&self) -> String;
}

struct Delay {
    minutes: u32,
}

struct Weather {
    wind: u32,
}

impl Report for Delay {
    fn summary(&self) -> String {
        format!("{} minutes late", self.minutes)
    }
}

impl Report for Weather {
    fn summary(&self) -> String {
        format!("Wind {} km/h", self.wind)
    }
}

fn parse(line: &str) -> Option<Box<dyn Report>> {
    let parts: Vec<&str> = line.split(',').collect();
    if parts[0] == "delay" && parts.len() == 2 {
        match parts[1].parse() {
            Ok(minutes) => Some(Box::new(Delay { minutes })),
            Err(_) => None,
        }
    } else if parts[0] == "weather" && parts.len() == 2 {
        match parts[1].parse() {
            Ok(wind) => Some(Box::new(Weather { wind })),
            Err(_) => None,
        }
    } else {
        None
    }
}

fn main() {
    for line in vec!["delay,15", "weather,22", "fog", "delay,soon"] {
        match parse(line) {
            Some(report) => println!("{}", report.summary()),
            None => println!("Skipped: {}", line),
        }
    }
}
