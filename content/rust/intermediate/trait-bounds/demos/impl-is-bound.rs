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

fn short(item: &impl Report) {
    println!("Short: {}", item.summary());
}

fn long<T: Report>(item: &T) {
    println!("Long: {}", item.summary());
}

fn main() {
    let late = Delay { ferry: String::from("Heron"), minutes: 15 };
    short(&late);
    long(&late);
}
