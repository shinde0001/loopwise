use std::io;

struct Trip {
    from: String,
    to: String,
    stops: Vec<String>,
    minutes: u32,
}

struct TripBuilder {
    from: Option<String>,
    to: Option<String>,
    stops: Vec<String>,
    minutes: u32,
}

impl TripBuilder {
    fn new() -> TripBuilder {
        TripBuilder { from: None, to: None, stops: Vec::new(), minutes: 60 }
    }

    fn from(mut self, port: &str) -> TripBuilder {
        self.from = Some(String::from(port));
        self
    }

    fn to(mut self, port: &str) -> TripBuilder {
        self.to = Some(String::from(port));
        self
    }

    fn stop(mut self, port: &str) -> TripBuilder {
        self.stops.push(String::from(port));
        self
    }

    fn minutes(mut self, minutes: u32) -> TripBuilder {
        self.minutes = minutes;
        self
    }

    fn build(self) -> Result<Trip, String> {
        let from = self.from.ok_or(String::from("missing from"))?;
        let to = self.to.ok_or(String::from("missing to"))?;
        if from == to {
            return Err(String::from("from and to are the same"));
        }
        if self.minutes < 10 || self.minutes > 240 {
            return Err(String::from("minutes must be 10 to 240"));
        }
        for stop in &self.stops {
            if *stop == from || *stop == to {
                return Err(format!("stop {} is an end of the trip", stop));
            }
        }
        Ok(Trip { from, to, stops: self.stops, minutes: self.minutes })
    }
}

fn read_trip(line: &str) -> Result<Trip, String> {
    let mut builder = TripBuilder::new();
    for part in line.split(';') {
        let pair: Vec<&str> = part.split('=').collect();
        if pair.len() != 2 {
            return Err(format!("unknown setting: {}", part));
        }
        builder = match pair[0] {
            "from" => builder.from(pair[1]),
            "to" => builder.to(pair[1]),
            "stop" => builder.stop(pair[1]),
            "minutes" => match pair[1].parse() {
                Ok(minutes) => builder.minutes(minutes),
                Err(_) => return Err(String::from("bad number")),
            },
            other => return Err(format!("unknown setting: {}", other)),
        };
    }
    builder.build()
}

fn main() {
    let count: usize = read_line().parse().unwrap();
    for _ in 0..count {
        let line = read_line();
        match read_trip(&line) {
            Ok(trip) => {
                let mut route = vec![trip.from.clone()];
                route.extend(trip.stops.iter().cloned());
                route.push(trip.to.clone());
                println!("Trip {}, {} min", route.join(" -> "), trip.minutes);
            }
            Err(message) => println!("Refused: {}", message),
        }
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
