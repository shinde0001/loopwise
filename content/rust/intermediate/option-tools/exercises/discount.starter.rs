use std::io;

fn discount(port: &str) -> Option<u32> {
    match port {
        "Old Mill" => Some(50),
        "Reed Point" => Some(120),
        _ => None,
    }
}

fn main() {
    let port = read_line();
    let off = match discount(&port) {
        Some(d) => d,
        None => 0,
    };
    println!("{}: {} cents", port, 450 - off);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
