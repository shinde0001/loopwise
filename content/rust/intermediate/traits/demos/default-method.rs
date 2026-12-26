trait Report {
    fn summary(&self) -> String;

    fn headline(&self) -> String {
        format!("== {} ==", self.summary())
    }
}

struct Delay {
    ferry: String,
    minutes: u32,
}

struct Weather {
    wind: u32,
}

impl Report for Delay {
    fn summary(&self) -> String {
        format!("{} is {} minutes late", self.ferry, self.minutes)
    }
}

impl Report for Weather {
    fn summary(&self) -> String {
        format!("Wind {} km/h", self.wind)
    }

    fn headline(&self) -> String {
        format!("WEATHER: {}", self.summary())
    }
}

fn main() {
    let late = Delay { ferry: String::from("Heron"), minutes: 15 };
    let today = Weather { wind: 22 };
    println!("{}", late.headline());
    println!("{}", today.headline());
}
