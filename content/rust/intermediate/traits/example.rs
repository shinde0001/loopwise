trait Report {
    fn summary(&self) -> String;
}

struct Delay {
    ferry: String,
    minutes: u32,
}

impl Report for Delay {
    fn summary(&self) -> String {
        format!("{} is {} minutes late", self.ferry, self.minutes)
    }
}

fn main() {
    let late = Delay { ferry: String::from("Heron"), minutes: 15 };
    println!("{}", late.summary());
}
