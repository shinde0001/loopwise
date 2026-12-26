use std::io;

fn main() {
    let raise: u32 = read_line().parse().unwrap();
    let line = read_line();
    let mut fares: Vec<u32> = Vec::new();
    for word in line.split_whitespace() {
        fares.push(word.parse().unwrap());
    }
    for fare in fares.iter_mut() {
        *fare += raise;
    }
    println!("{:?}", fares);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
