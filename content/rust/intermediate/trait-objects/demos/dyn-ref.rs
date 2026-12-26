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

fn print_board(item: &dyn Report) {
    println!("Board: {}", item.summary());
}

fn main() {
    let late = Delay { minutes: 15 };
    let wind = Weather { wind: 22 };
    print_board(&late);
    print_board(&wind);
}
