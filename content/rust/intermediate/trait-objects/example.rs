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

fn main() {
    let mut board: Vec<Box<dyn Report>> = Vec::new();
    board.push(Box::new(Delay { minutes: 15 }));
    board.push(Box::new(Weather { wind: 22 }));
    board.push(Box::new(Delay { minutes: 5 }));
    for item in &board {
        println!("{}", item.summary());
    }
}
