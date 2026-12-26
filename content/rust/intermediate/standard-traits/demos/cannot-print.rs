struct Delay {
    ferry: String,
    minutes: u32,
}

fn main() {
    let late = Delay { ferry: String::from("Heron"), minutes: 15 };
    println!("{}", late);
}
