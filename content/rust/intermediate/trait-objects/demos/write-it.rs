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

struct Closed {
    port: String,
}

impl Report for Closed {
    fn summary(&self) -> String {
        format!("{} is closed", self.port)
    }
}

fn main() {
    let mut board: Vec<Box<dyn Report>> = Vec::new();
    board.push(Box::new(Delay { minutes: 10 }));
    board.push(Box::new(Weather { wind: 30 }));
    board.push(Box::new(Closed { port: String::from("Old Mill") }));
    for item in &board {
        println!("* {}", item.summary());
    }
}
