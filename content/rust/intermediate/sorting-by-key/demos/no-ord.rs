#[derive(Debug)]
struct Delay {
    ferry: String,
    minutes: u32,
}

fn delay(ferry: &str, minutes: u32) -> Delay {
    Delay { ferry: String::from(ferry), minutes }
}

fn main() {
    let mut week = vec![delay("Swan", 12), delay("Heron", 5), delay("Wren", 40)];
    week.sort();
    println!("{:?}", week);
}
