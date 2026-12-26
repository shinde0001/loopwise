#[derive(Debug)]
struct Delay {
    ferry: String,
    minutes: u32,
}

fn main() {
    let d = Delay { ferry: String::from("Heron"), minutes: 15 };
    println!("{:?}", d);
}
