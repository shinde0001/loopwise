#[derive(Debug)]
struct Delay {
    ferry: String,
    minutes: u32,
}

fn delay(ferry: &str, minutes: u32) -> Delay {
    Delay { ferry: String::from(ferry), minutes }
}

fn ferry_of(d: &Delay) -> &String {
    &d.ferry
}

fn main() {
    let mut week = vec![delay("Swan", 12), delay("Heron", 5)];
    week.sort_by_key(ferry_of);
    println!("{:?}", week);
}
