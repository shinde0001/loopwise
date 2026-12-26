use std::fs;
use std::io;

fn main() {
    let count: u32 = read_line().parse().unwrap();
    let mut text = String::new();
    for _ in 0..count {
        let port = read_line();
        text.push_str(&port);
        text.push('\n');
    }
    fs::write("ports.txt", &text).expect("could not write ports.txt");
    let back = fs::read_to_string("ports.txt").expect("could not read ports.txt");
    println!("ports.txt has {} lines:", back.lines().count());
    print!("{}", back);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
