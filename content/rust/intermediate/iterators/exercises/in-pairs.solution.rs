use std::io;

fn main() {
    let line = read_line();
    let mut trips: Vec<u32> = Vec::new();
    for word in line.split_whitespace() {
        trips.push(word.parse().unwrap());
    }
    let mut it = trips.iter();
    while let Some(a) = it.next() {
        match it.next() {
            Some(b) => println!("{} + {} = {}", a, b, a + b),
            None => println!("{} alone", a),
        }
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
